import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { fadeUp } from '../utils/motionVariants'

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
        <div className="chart-tooltip">
            <p className="chart-tooltip-label">{label}</p>
            {payload.map((entry) => (
                <p key={entry.name} style={{ color: entry.color }}>
                    {entry.name}: {entry.value}
                </p>
            ))}
        </div>
    )
}

export const TrendChart = ({ data }) => {
    return (
        <motion.div
            className="analysis-panel"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
        >
            <h3>Sleep, mood &amp; energy over time</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(94,168,255,0.08)" />
                    <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line
                        type="monotone"
                        dataKey="sleep"
                        stroke="#2dd4bf"
                        strokeWidth={2.5}
                        dot={false}
                        name="Sleep (hours)"
                        animationDuration={1200}
                        animationEasing="ease-out"
                    />
                    <Line
                        type="monotone"
                        dataKey="mood"
                        stroke="#5ea8ff"
                        strokeWidth={2.5}
                        dot={false}
                        name="Mood (1-10)"
                        animationDuration={1400}
                        animationEasing="ease-out"
                    />
                    <Line
                        type="monotone"
                        dataKey="energy"
                        stroke="#ffd166"
                        strokeWidth={2.5}
                        dot={false}
                        name="Energy (1-10)"
                        animationDuration={1600}
                        animationEasing="ease-out"
                    />
                </LineChart>
            </ResponsiveContainer>
        </motion.div>
    )
}
