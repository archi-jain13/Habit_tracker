import { useMemo } from 'react'
import { DashboardCard } from './components/DashboardCard'
import { TrendChart } from './components/TrendChart'
import { WeekdayChart } from './components/WeekdayChart'
import { CorrelationTable } from './components/CorrelationTable'
import { useHabitData } from './hooks/useHabitData'

function App() {
    const { rows, loading, error, stats } = useHabitData()

    const trendData = useMemo(() => {
        return rows.map(row => ({
            date: row.Date,
            sleep: row.Sleep_Hours,
            mood: row.Evening_Mood,
            energy: row.Energy_Level,
            productivity: row.Productivity_Hours,
        }))
    }, [rows])

    const weekdayData = useMemo(() => {
        const dayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        return dayOrder.map(day => {
            const dayRows = rows.filter(r => r.Day_of_Week === day)
            const avg = (key) => dayRows.length ? dayRows.reduce((s, r) => s + r[key], 0) / dayRows.length : 0
            return {
                day: day.substring(0, 3),
                sleep: parseFloat(avg('Sleep_Hours').toFixed(2)),
                productivity: parseFloat(avg('Productivity_Hours').toFixed(2)),
                mood: parseFloat(avg('Evening_Mood').toFixed(2)),
            }
        })
    }, [rows])

    const correlations = useMemo(() => {
        const corr = (x, y) => {
            const n = x.length
            if (!n) return 0
            const mx = x.reduce((a, b) => a + b, 0) / n
            const my = y.reduce((a, b) => a + b, 0) / n
            let nume = 0, denX = 0, denY = 0
            for (let i = 0; i < n; i++) {
                const dx = x[i] - mx, dy = y[i] - my
                nume += dx * dy
                denX += dx * dx
                denY += dy * dy
            }
            return denX * denY === 0 ? 0 : nume / Math.sqrt(denX * denY)
        }

        return [
            { label: 'Sleep vs Energy', value: corr(rows.map(r => r.Sleep_Hours), rows.map(r => r.Energy_Level)).toFixed(3) },
            { label: 'Sleep vs Productivity', value: corr(rows.map(r => r.Sleep_Hours), rows.map(r => r.Productivity_Hours)).toFixed(3) },
            { label: 'Reading vs Mood', value: corr(rows.map(r => r.Reading_Time), rows.map(r => r.Evening_Mood)).toFixed(3) },
            { label: 'Energy vs Productivity', value: corr(rows.map(r => r.Energy_Level), rows.map(r => r.Productivity_Hours)).toFixed(3) },
        ]
    }, [rows])

    if (loading) {
        return (
            <div className="min-h-screen bg-dark-900 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-slate-400">Loading dashboard...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen bg-dark-900 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-400 mb-2">Error Loading Dashboard</h2>
                    <p className="text-slate-400">{error}</p>
                    <p className="text-slate-500 text-sm mt-4">Make sure the HTTP server is running from the project root.</p>
                </div>
            </div>
        )
    }

    if (!stats) {
        return (
            <div className="min-h-screen bg-dark-900 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">No Habit Data Yet</h2>
                    <p className="text-slate-400">Add entries using <code className="bg-slate-800 px-2 py-1 rounded">scripts/data_entry.py</code> and refresh the page.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-dark-900 text-slate-100">
            {/* Header */}
            <header className="border-b border-slate-700 bg-gradient-to-r from-dark-800 to-dark-700">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="flex justify-between items-end">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">📊 Streakify</h1>
                            <p className="text-slate-400">Track sleep, mood, energy, and productivity from your daily logs</p>
                        </div>
                        <div className="bg-accent-blue text-dark-900 px-4 py-2 rounded-full font-bold">
                            {stats.daysTracked} days tracked
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* KPI Cards */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    <DashboardCard title="Avg Sleep" value={`${stats.avgSleep}h`} icon="😴" />
                    <DashboardCard title="Avg Sleep Quality" value={`${stats.avgQuality}/10`} icon="⭐" />
                    <DashboardCard title="Avg Evening Mood" value={`${stats.avgMood}/10`} icon="😊" />
                    <DashboardCard title="Avg Energy" value={`${stats.avgEnergy}/10`} icon="⚡" />
                    <DashboardCard title="Avg Productivity" value={`${stats.avgProductivity}h`} icon="💼" />
                    <DashboardCard title="Avg Reading" value={`${stats.avgReading}m`} icon="📚" />
                </section>

                {/* Charts */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <TrendChart data={trendData} />
                    <WeekdayChart data={weekdayData} />
                </section>

                {/* Tables */}
                <section className="grid grid-cols-1 gap-6">
                    <CorrelationTable correlations={correlations} />

                    {/* Recent Entries */}
                    <div className="bg-gradient-to-b from-dark-800 to-dark-700 border border-slate-700 rounded-lg p-4 shadow-lg">
                        <h3 className="text-lg font-semibold mb-4">📋 Recent Entries</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-600">
                                        <th className="text-left py-2 px-3 text-slate-400">Date</th>
                                        <th className="text-right py-2 px-3 text-slate-400">Sleep</th>
                                        <th className="text-right py-2 px-3 text-slate-400">Quality</th>
                                        <th className="text-right py-2 px-3 text-slate-400">Mood</th>
                                        <th className="text-right py-2 px-3 text-slate-400">Energy</th>
                                        <th className="text-right py-2 px-3 text-slate-400">Productivity</th>
                                        <th className="text-right py-2 px-3 text-slate-400">Reading</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.slice(-5).reverse().map((row, idx) => (
                                        <tr key={idx} className="border-b border-slate-700 hover:bg-dark-700 transition">
                                            <td className="py-3 px-3">{row.Date}</td>
                                            <td className="text-right py-3 px-3">{row.Sleep_Hours}h</td>
                                            <td className="text-right py-3 px-3">{row.Sleep_Quality}/10</td>
                                            <td className="text-right py-3 px-3">{row.Evening_Mood}/10</td>
                                            <td className="text-right py-3 px-3">{row.Energy_Level}/10</td>
                                            <td className="text-right py-3 px-3">{row.Productivity_Hours}h</td>
                                            <td className="text-right py-3 px-3">{row.Reading_Time}m</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}

export default App
