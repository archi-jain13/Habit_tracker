import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motionVariants'

export const CorrelationTable = ({ correlations }) => {
    const getInterpretation = (value) => {
        const num = parseFloat(value)
        if (Number.isNaN(num)) return 'No relationship'
        if (num >= 0.5) return 'Strong positive'
        if (num >= 0.3) return 'Moderate positive'
        if (num <= -0.5) return 'Strong negative'
        if (num <= -0.3) return 'Moderate negative'
        return 'Weak / none'
    }

    const barWidth = (value) => {
        const num = Math.abs(parseFloat(value))
        return `${Number.isNaN(num) ? 0 : Math.min(num, 1) * 100}%`
    }

    return (
        <motion.div
            className="analysis-panel"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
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
                                animate={{ opacity: 1, x: 0 }}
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
                                                animate={{ width: barWidth(item.value) }}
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
