import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootCsvPath = path.resolve(__dirname, '../data/habit_data.csv')
const publicCsvPath = path.resolve(__dirname, 'public/data/habit_data.csv')
const csvColumns = ['Date', 'Day_of_Week', 'Sleep_Hours', 'Sleep_Quality', 'Bedtime', 'Wake_Time', 'Exercise', 'Exercise_Type', 'Exercise_Duration', 'Reading_Time', 'Morning_Mood', 'Evening_Mood', 'Energy_Level', 'Productivity_Hours', 'Tasks_Completed', 'Water_Glasses', 'Screen_Time', 'Notes']

const readRequestBody = (req) => new Promise((resolve, reject) => {
    let body = ''
    req.on('data', chunk => { body += chunk })
    req.on('end', () => resolve(body))
    req.on('error', reject)
})

const csvValue = (value) => {
    const text = String(value ?? '')
    return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
}

const parseCsvRows = (csv) => {
    const lines = csv.trim().split('\n')
    if (lines.length < 2) return []
    const headers = lines[0].split(',')
    return lines.slice(1).map(line => {
        const values = line.split(',')
        const row = {}
        headers.forEach((h, i) => { row[h.trim()] = values[i]?.trim() ?? '' })
        return row
    }).filter(row => row.Date)
}

const computeStats = (rows) => {
    if (!rows.length) return null
    const avg = (key) => rows.reduce((s, r) => s + (parseFloat(r[key]) || 0), 0) / rows.length
    return {
        daysTracked: rows.length,
        avgSleep: avg('Sleep_Hours').toFixed(1),
        avgQuality: avg('Sleep_Quality').toFixed(1),
        avgMood: avg('Evening_Mood').toFixed(1),
        avgEnergy: avg('Energy_Level').toFixed(1),
        avgProductivity: avg('Productivity_Hours').toFixed(1),
        avgReading: avg('Reading_Time').toFixed(0),
    }
}

const syncPublicCsv = async () => {
    try {
        const csv = await fs.readFile(rootCsvPath, 'utf-8')
        await fs.mkdir(path.dirname(publicCsvPath), { recursive: true })
        await fs.writeFile(publicCsvPath, csv, 'utf-8')
    } catch { /* public sync is best-effort */ }
}

const formatEntry = (entry) => {
    if (!entry.Date) throw new Error('Date is required.')
    const dayOfWeek = new Date(`${entry.Date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long' })
    const row = { ...entry, Day_of_Week: dayOfWeek }
    return csvColumns.map(column => csvValue(row[column])).join(',')
}

const appendEntries = async (entries) => {
    const lines = entries.map(formatEntry)
    const existing = await fs.readFile(rootCsvPath, 'utf-8').catch(() => `${csvColumns.join(',')}\n`)
    const prefix = existing.endsWith('\n') ? '' : '\n'
    await fs.appendFile(rootCsvPath, `${prefix}${lines.join('\n')}\n`, 'utf-8')
    await syncPublicCsv()
}

const sendJson = (res, status, data) => {
    res.statusCode = status
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify(data))
}

const addHabitEntry = async (req, res) => {
    try {
        const entry = JSON.parse(await readRequestBody(req))
        await appendEntries([entry])
        sendJson(res, 201, { message: 'Entry saved.' })
    } catch (error) {
        sendJson(res, 400, { message: error.message || 'Could not save entry.' })
    }
}

const addBatchEntries = async (req, res) => {
    try {
        const { entries } = JSON.parse(await readRequestBody(req))
        if (!Array.isArray(entries) || !entries.length) {
            throw new Error('At least one entry is required.')
        }
        await appendEntries(entries)
        sendJson(res, 201, { message: `${entries.length} entr${entries.length === 1 ? 'y' : 'ies'} saved.`, count: entries.length })
    } catch (error) {
        sendJson(res, 400, { message: error.message || 'Could not save entries.' })
    }
}

const getStats = async (_req, res) => {
    try {
        const csv = await fs.readFile(rootCsvPath, 'utf-8')
        const rows = parseCsvRows(csv)
        sendJson(res, 200, { stats: computeStats(rows), recent: rows.slice(-5).reverse() })
    } catch (error) {
        sendJson(res, 500, { message: error.message || 'Could not compute stats.' })
    }
}

const registerHabitRoutes = (server) => {
    server.middlewares.use('/api/habit-data/batch', async (req, res, next) => {
        if (req.method === 'POST') return addBatchEntries(req, res)
        return next()
    })

    server.middlewares.use('/api/habit-data/stats', async (req, res, next) => {
        if (req.method === 'GET') return getStats(req, res)
        return next()
    })

    server.middlewares.use('/api/habit-data', async (req, res, next) => {
        if (req.method === 'POST') return addHabitEntry(req, res)
        if (req.method !== 'GET') return next()
        try {
            const csv = await fs.readFile(rootCsvPath, 'utf-8')
            res.statusCode = 200
            res.setHeader('Content-Type', 'text/csv; charset=utf-8')
            res.setHeader('Cache-Control', 'no-store')
            res.end(csv)
        } catch (_error) {
            sendJson(res, 500, { message: 'Could not load live habit data.' })
        }
    })
}

const liveHabitDataApi = () => ({
    name: 'live-habit-data-api',
    configureServer(server) {
        registerHabitRoutes(server)
    },
    configurePreviewServer(server) {
        registerHabitRoutes(server)
    },
})

export default defineConfig({
    plugins: [react(), liveHabitDataApi()],
    server: {
        port: 3000,
        open: true,
    },
})
