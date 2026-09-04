import { motion } from 'framer-motion'

const orbs = [
    { size: 420, x: '8%', y: '12%', color: 'rgba(45, 212, 191, 0.12)', duration: 18 },
    { size: 320, x: '78%', y: '8%', color: 'rgba(34, 211, 238, 0.1)', duration: 22 },
    { size: 280, x: '65%', y: '72%', color: 'rgba(94, 168, 255, 0.08)', duration: 20 },
    { size: 200, x: '15%', y: '68%', color: 'rgba(125, 255, 206, 0.07)', duration: 16 },
]

export const AnimatedBackground = () => (
    <div className="bg-orbs" aria-hidden="true">
        {orbs.map((orb, i) => (
            <motion.div
                key={i}
                className="bg-orb"
                style={{
                    width: orb.size,
                    height: orb.size,
                    left: orb.x,
                    top: orb.y,
                    background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
                }}
                animate={{
                    x: [0, 30, -20, 0],
                    y: [0, -25, 15, 0],
                    scale: [1, 1.08, 0.95, 1],
                }}
                transition={{
                    duration: orb.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
        ))}
        <div className="bg-grid" />
    </div>
)
