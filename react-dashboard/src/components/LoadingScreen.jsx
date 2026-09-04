import { motion } from 'framer-motion'

export const LoadingScreen = () => (
    <div className="loading-screen">
        <motion.div
            className="loading-ring"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="loading-text"
        >
            Loading your habits...
        </motion.p>
    </div>
)
