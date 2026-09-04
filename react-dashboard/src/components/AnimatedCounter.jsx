import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export const AnimatedCounter = ({ value, duration = 1.2 }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })
    const [display, setDisplay] = useState('0')

    useEffect(() => {
        if (!isInView) return

        const numericMatch = String(value).match(/^([\d.]+)(.*)$/)
        if (!numericMatch) {
            setDisplay(value)
            return
        }

        const target = parseFloat(numericMatch[1])
        const suffix = numericMatch[2] || ''
        const decimals = (numericMatch[1].split('.')[1] || '').length
        const start = performance.now()

        const tick = (now) => {
            const progress = Math.min((now - start) / (duration * 1000), 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = target * eased
            setDisplay(`${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`)
            if (progress < 1) requestAnimationFrame(tick)
        }

        requestAnimationFrame(tick)
    }, [value, isInView, duration])

    return (
        <motion.span ref={ref} className="stat-value teal">
            {display}
        </motion.span>
    )
}
