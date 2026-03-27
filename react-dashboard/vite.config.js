import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootCsvPath = path.resolve(__dirname, '../data/habit_data.csv')

const liveHabitDataApi = () => ({
    name: 'live-habit-data-api',
    configureServer(server) {
        server.middlewares.use('/api/habit-data', async (_req, res) => {
            try {
                const csv = await fs.readFile(rootCsvPath, 'utf-8')
                res.statusCode = 200
                res.setHeader('Content-Type', 'text/csv; charset=utf-8')
                res.setHeader('Cache-Control', 'no-store')
                res.end(csv)
            } catch (_error) {
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json; charset=utf-8')
                res.end(JSON.stringify({ message: 'Could not load live habit data.' }))
            }
        })
    },
    configurePreviewServer(server) {
        server.middlewares.use('/api/habit-data', async (_req, res) => {
            try {
                const csv = await fs.readFile(rootCsvPath, 'utf-8')
                res.statusCode = 200
                res.setHeader('Content-Type', 'text/csv; charset=utf-8')
                res.setHeader('Cache-Control', 'no-store')
                res.end(csv)
            } catch (_error) {
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json; charset=utf-8')
                res.end(JSON.stringify({ message: 'Could not load live habit data.' }))
            }
        })
    },
})

export default defineConfig({
    plugins: [react(), liveHabitDataApi()],
    server: {
        port: 3000,
        open: true,
    },
})
