import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { fadeUp } from '../utils/motionVariants'

export const WeekdayChart = ({ data }) => {
    return (
        <motion.div
            className="analysis-panel"
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
        >
            <h3>Weekday comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(94,168,255,0.08)" />
                    <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                    <Tooltip
                        contentStyle={{
                            background: 'rgba(16,26,46,0.95)',
                            border: '1px solid rgba(94,168,255,0.15)',
                            borderRadius: 10,
                            fontSize: 12,
                        }}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="sleep" fill="#2dd4bf" name="Sleep (hours)" radius={[4, 4, 0, 0]} animationDuration={1000} />
                    <Bar dataKey="productivity" fill="#5ea8ff" name="Productivity (hours)" radius={[4, 4, 0, 0]} animationDuration={1200} />
                    <Bar dataKey="mood" fill="#ffd166" name="Mood (1-10)" radius={[4, 4, 0, 0]} animationDuration={1400} />
                </BarChart>
            </ResponsiveContainer>
        </motion.div>
    )
}
