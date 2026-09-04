import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motionVariants'
import { AnimatedCounter } from './AnimatedCounter'

export const DashboardCard = ({ title, value, icon = null, index = 0 }) => {
    const Icon = icon

    return (
        <motion.div
            className="stat-card"
            custom={index * 0.06}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            whileHover={{ y: -4 }}
        >
            {Icon && <span className="stat-icon" aria-hidden="true"><Icon size={26} strokeWidth={1.8} /></span>}
            <p className="stat-label">{title}</p>
            <AnimatedCounter value={value} />
        </motion.div>
    )
}
