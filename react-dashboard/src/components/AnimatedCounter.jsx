import { useEffect, useState } from 'react'

export const AnimatedCounter = ({ value, duration = 1.2 }) => {
    const [display, setDisplay] = useState(String(value))

    useEffect(() => {
        const numericMatch = String(value).match(/^(-?[\d.]+)(.*)$/)
        if (!numericMatch) {
            setDisplay(String(value))
            return undefined
        }

        const target = parseFloat(numericMatch[1])
        const suffix = numericMatch[2] || ''
        const decimals = (numericMatch[1].split('.')[1] || '').length
        const start = performance.now()
        let frameId = 0

        const tick = (now) => {
            const progress = Math.min((now - start) / (duration * 1000), 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = target * eased
            if (progress < 1) {
                setDisplay(`${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`)
                frameId = requestAnimationFrame(tick)
            } else {
                setDisplay(String(value))
            }
        }

        frameId = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frameId)
    }, [value, duration])

    return <span className="stat-value teal">{display}</span>
}
