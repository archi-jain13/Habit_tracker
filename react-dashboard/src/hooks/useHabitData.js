import { useEffect, useState, useMemo } from 'react'
import Papa from 'papaparse'

const parseRows = (csv) => {
    const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true })
    if (parsed.errors.length) throw new Error(parsed.errors[0].message)

    return parsed.data
        .filter(row => row.Date && row.Date.trim())
        .map(row => ({
            ...row,
            Date: row.Date,
            Day_of_Week: row.Day_of_Week,
            Sleep_Hours: parseFloat(row.Sleep_Hours) || 0,
            Sleep_Quality: parseInt(row.Sleep_Quality) || 0,
            Morning_Mood: parseInt(row.Morning_Mood) || 0,
            Evening_Mood: parseInt(row.Evening_Mood) || 0,
            Energy_Level: parseInt(row.Energy_Level) || 0,
            Productivity_Hours: parseFloat(row.Productivity_Hours) || 0,
            Reading_Time: parseInt(row.Reading_Time) || 0,
            Tasks_Completed: parseInt(row.Tasks_Completed) || 0,
        }))
}

export const useHabitData = () => {
    const [rows, setRows] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchData = async () => {
        try {
            let response = await fetch('/api/habit-data', { cache: 'no-store' })
            if (!response.ok) {
                response = await fetch('/data/habit_data.csv', { cache: 'no-store' })
            }
            if (!response.ok) throw new Error('Could not load habit data')

            const csv = await response.text()
            setRows(parseRows(csv))
        } catch (err) {
            setError(err.message)
            setRows([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const analyzeEntries = async (entries) => {
        const response = await fetch('/api/habit-data/batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ entries }),
        })
        const result = await response.json()
        if (!response.ok) throw new Error(result.message || 'Could not save entries')
        await fetchData()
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
