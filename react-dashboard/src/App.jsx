import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Briefcase, Moon, Smile, Star, Zap } from 'lucide-react'
import { DashboardCard } from './components/DashboardCard'
import { TrendChart } from './components/TrendChart'
import { WeekdayChart } from './components/WeekdayChart'
import { CorrelationTable } from './components/CorrelationTable'
import { EntryForm } from './components/EntryForm'
import { AnimatedBackground } from './components/AnimatedBackground'
import { LoadingScreen } from './components/LoadingScreen'
import { useHabitData } from './hooks/useHabitData'
import { fadeUp, staggerContainer } from './utils/motionVariants'

function App() {
    const { rows, loading, error, stats, analyzeEntries } = useHabitData()
    const [showAnalysis, setShowAnalysis] = useState(false)

    const analyzeAndShow = async (entries) => {
        await analyzeEntries(entries)
        setShowAnalysis(true)
    }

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

    const kpiCards = stats ? [
        { title: 'Avg Sleep', value: `${stats.avgSleep}h`, icon: Moon },
        { title: 'Sleep Quality', value: `${stats.avgQuality}/10`, icon: Star },
        { title: 'Evening Mood', value: `${stats.avgMood}/10`, icon: Smile },
        { title: 'Avg Energy', value: `${stats.avgEnergy}/10`, icon: Zap },
        { title: 'Productivity', value: `${stats.avgProductivity}h`, icon: Briefcase },
        { title: 'Avg Reading', value: `${stats.avgReading}m`, icon: BookOpen },
    ] : []

    if (loading) return <LoadingScreen />

    if (error) {
        return (
            <div className="error-screen">
                <div>
                    <h2 className="error-title">Error loading dashboard</h2>
                    <p className="error-message">{error}</p>
                    <p className="error-hint">Make sure the dev server is running from react-dashboard.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="app-shell">
            <AnimatedBackground />

            <header className="dashboard-header">
                <div className="dashboard-wrap">
                    <div className="header-brand">
                        <img className="logo-icon" src="/logo.png" alt="Streakify logo" />
                        <span className="logo-text">Streakify</span>
                    </div>
                    {stats && (
                        <motion.span
                            className="header-badge"
                            initial={{ opacity: 0, x: 12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <span className="header-badge-dot" />
                            {stats.daysTracked} days tracked
                        </motion.span>
                    )}
                </div>
            </header>

            <main className="dashboard-main">
                <div className="dashboard-wrap">
                    {!showAnalysis && (
                        <motion.section
                            className="hero-section"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: [0.16, 0.9, 0.3, 1] }}
                        >
                            <h1 className="hero-title">Track habits. See patterns. Level up.</h1>
                            <p className="hero-subtitle">
                                Log your daily sleep, mood, energy, and productivity — then unlock insights with one click.
                            </p>
                        </motion.section>
                    )}

                    <EntryForm onAnalyze={analyzeAndShow} />

                    <AnimatePresence>
                        {showAnalysis && stats && (
                            <motion.div
                                className="analysis-section"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <motion.section
                                    className="stat-grid"
                                    variants={staggerContainer}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    {kpiCards.map((card, idx) => (
                                        <DashboardCard key={card.title} {...card} index={idx} />
                                    ))}
                                </motion.section>

                                <section className="chart-row">
                                    <TrendChart data={trendData} />
                                    <WeekdayChart data={weekdayData} />
                                </section>

                                <section className="table-row">
                                    <CorrelationTable correlations={correlations} />

                                    <motion.div
                                        className="analysis-panel"
                                        variants={fadeUp}
                                        custom={0.15}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                    >
                                        <h3>Recent entries</h3>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead>
                                                    <tr>
                                                        <th>Date</th>
                                                        <th style={{ textAlign: 'right' }}>Sleep</th>
                                                        <th style={{ textAlign: 'right' }}>Quality</th>
                                                        <th style={{ textAlign: 'right' }}>Mood</th>
                                                        <th style={{ textAlign: 'right' }}>Energy</th>
                                                        <th style={{ textAlign: 'right' }}>Productivity</th>
                                                        <th style={{ textAlign: 'right' }}>Reading</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {rows.slice(-5).reverse().map((row, idx) => (
                                                        <motion.tr
                                                            key={row.Date + idx}
                                                            initial={{ opacity: 0, y: 8 }}
                                                            whileInView={{ opacity: 1, y: 0 }}
                                                            viewport={{ once: true }}
                                                            transition={{ delay: idx * 0.06 }}
                                                        >
                                                            <td>{row.Date}</td>
                                                            <td style={{ textAlign: 'right' }}>{row.Sleep_Hours}h</td>
                                                            <td style={{ textAlign: 'right' }}>{row.Sleep_Quality}/10</td>
                                                            <td style={{ textAlign: 'right' }}>{row.Evening_Mood}/10</td>
                                                            <td style={{ textAlign: 'right' }}>{row.Energy_Level}/10</td>
                                                            <td style={{ textAlign: 'right' }}>{row.Productivity_Hours}h</td>
                                                            <td style={{ textAlign: 'right' }}>{row.Reading_Time}m</td>
                                                        </motion.tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </motion.div>
                                </section>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
        </div>
    )
}

export default App
