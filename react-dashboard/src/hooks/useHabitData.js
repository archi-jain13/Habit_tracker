import { useEffect, useState, useMemo, useCallback } from 'react'
import Papa from 'papaparse'

const LOCAL_STORAGE_KEY = 'streakify_local_entries'

const getDayOfWeek = (dateStr) => {
    const parsed = new Date(`${dateStr}T12:00:00`)
    if (Number.isNaN(parsed.getTime())) return ''
    return parsed.toLocaleDateString('en-US', { weekday: 'long' })
}

const normalizeRow = (row) => {
    const date = String(row.Date || '').trim()
    const dayOfWeek = String(row.Day_of_Week || '').trim() || getDayOfWeek(date)

    return {
        ...row,
        Date: date,
        Day_of_Week: dayOfWeek,
        Sleep_Hours: parseFloat(row.Sleep_Hours) || 0,
        Sleep_Quality: parseInt(row.Sleep_Quality, 10) || 0,
        Morning_Mood: parseInt(row.Morning_Mood, 10) || 0,
        Evening_Mood: parseInt(row.Evening_Mood, 10) || 0,
        Energy_Level: parseInt(row.Energy_Level, 10) || 0,
        Productivity_Hours: parseFloat(row.Productivity_Hours) || 0,
        Reading_Time: parseInt(row.Reading_Time, 10) || 0,
        Tasks_Completed: parseInt(row.Tasks_Completed, 10) || 0,
    }
}

const sortRowsByDate = (rows) =>
    rows
        .map((row, idx) => ({ row, idx }))
        .sort((a, b) => a.row.Date.localeCompare(b.row.Date) || a.idx - b.idx)
        .map(({ row }) => row)

const loadLocalEntries = () => {
    try {
        const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? parsed.map(normalizeRow).filter(r => r.Date) : []
    } catch {
        return []
    }
}

const saveLocalEntries = (entries) => {
    try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries))
    } catch {
        // Ignore storage quota or private-browsing errors
    }
}

const parseRows = (csv) => {
    const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true })
    if (!parsed.data.length && parsed.errors.length) {
        throw new Error(parsed.errors[0].message)
    }

    return parsed.data
        .filter(row => row.Date && String(row.Date).trim())
        .map(normalizeRow)
}

const isCsvResponse = (response) => {
    if (!response.ok) return false
    const contentType = response.headers.get('content-type') || ''
    return !contentType.includes('text/html')
}

export const useHabitData = () => {
    const [rows, setRows] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchData = useCallback(async () => {
        try {
            let response = await fetch('/api/habit-data', { cache: 'no-store' })
            if (!isCsvResponse(response)) {
                response = await fetch('/data/habit_data.csv', { cache: 'no-store' })
            }
            if (!isCsvResponse(response)) throw new Error('Could not load habit data')

            const csv = await response.text()
            const csvRows = parseRows(csv)
            const localRows = loadLocalEntries()
            setRows(sortRowsByDate([...csvRows, ...localRows]))
            setError('')
        } catch (err) {
            setError(err.message)
            setRows([])
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchData()
    }, [fetchData])

    const analyzeEntries = async (entries) => {
        if (!entries || !entries.length) {
            await fetchData()
            return { mode: 'existing' }
        }

        const normalizedEntries = entries.map(normalizeRow)

        try {
            const response = await fetch('/api/habit-data/batch', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ entries }),
            })

            const contentType = response.headers.get('content-type') || ''
            const isJson = contentType.includes('application/json')

            if (response.ok && isJson) {
                await response.json()
                await fetchData()
                return { mode: 'server' }
            }

            if (isJson && response.status >= 400 && response.status < 500 && response.status !== 404 && response.status !== 405) {
                const result = await response.json()
                throw new Error(result.message || 'Could not save entries')
            }
        } catch (err) {
            if (err instanceof Error && err.name !== 'TypeError' && !err.message.includes('JSON')) {
                throw err
            }
        }

        // Static hosting fallback (e.g. Vercel): persist entries in localStorage and update state
        const nextLocal = [...loadLocalEntries(), ...normalizedEntries]
        saveLocalEntries(nextLocal)
        setRows(current => sortRowsByDate([...current, ...normalizedEntries]))
        return { mode: 'local' }
    }

    const stats = useMemo(() => {
        if (!rows.length) return null

        const avg = (key) => {
            const sum = rows.reduce((acc, row) => acc + (row[key] || 0), 0)
            return rows.length ? sum / rows.length : 0
        }

        return {
            daysTracked: rows.length,
            avgSleep: avg('Sleep_Hours').toFixed(1),
            avgQuality: avg('Sleep_Quality').toFixed(1),
            avgMood: avg('Evening_Mood').toFixed(1),
            avgEnergy: avg('Energy_Level').toFixed(1),
            avgProductivity: avg('Productivity_Hours').toFixed(1),
            avgReading: avg('Reading_Time').toFixed(0),
        }
    }, [rows])

    return { rows, loading, error, stats, analyzeEntries }
}
