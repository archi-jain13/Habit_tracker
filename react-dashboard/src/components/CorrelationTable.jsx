import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motionVariants'

export const CorrelationTable = ({ correlations }) => {
    const getInterpretation = (value) => {
        const num = parseFloat(value)
        if (num > 0.5) return 'Strong positive'
        if (num > 0.3) return 'Moderate positive'
        if (num > -0.3 && num < 0.3) return 'Weak / none'
        if (num < -0.3) return 'Negative'
        return 'No relationship'
    }

    const barWidth = (value) => `${Math.abs(parseFloat(value)) * 100}%`

    return (
        <motion.div
            className="analysis-panel"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
        >
            <h3>Correlations</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr>
                            <th>Habit pair</th>
                            <th>Strength</th>
                            <th>Interpretation</th>
                        </tr>
                    </thead>
                    <tbody>
                        {correlations.map((item, idx) => (
                            <motion.tr
                                key={item.label}
                                initial={{ opacity: 0, x: -12 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08, duration: 0.4 }}
                            >
                                <td>{item.label}</td>
                                <td>
                                    <div className="corr-bar-wrap">
                                        <span className="corr-value">{item.value}</span>
                                        <div className="corr-bar">
                                            <motion.div
                                                className="corr-bar-fill"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: barWidth(item.value) }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 0.9, 0.3, 1] }}
                                            />
                                        </div>
                                    </div>
                                </td>
                                <td className="text-slate-300">{getInterpretation(item.value)}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="text-xs text-slate-400 mt-3">Near +1 = strong positive, near -1 = opposite trend</p>
        </motion.div>
    )
}
