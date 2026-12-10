import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp } from '../utils/motionVariants'

const getTodayLocalDate = () => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

const createInitialEntry = () => ({
    Date: getTodayLocalDate(),
    Sleep_Hours: '',
    Sleep_Quality: '',
    Bedtime: '',
    Wake_Time: '',
    Exercise: 'no',
    Exercise_Type: '',
    Exercise_Duration: '0',
    Reading_Time: '',
    Morning_Mood: '',
    Evening_Mood: '',
    Energy_Level: '',
    Productivity_Hours: '',
    Tasks_Completed: '',
    Water_Glasses: '',
    Screen_Time: '',
    Notes: '',
})

const fields = [
    ['Sleep_Hours', 'Sleep hours', 'number', '0.1', '0', '24'],
    ['Sleep_Quality', 'Sleep quality (1-10)', 'number', '1', '1', '10'],
    ['Bedtime', 'Bedtime', 'time'],
    ['Wake_Time', 'Wake time', 'time'],
    ['Exercise_Type', 'Exercise type', 'text'],
    ['Exercise_Duration', 'Exercise minutes', 'number', '1', '0', '1440'],
    ['Reading_Time', 'Reading minutes', 'number', '1', '0', '1440'],
    ['Morning_Mood', 'Morning mood (1-10)', 'number', '1', '1', '10'],
    ['Evening_Mood', 'Evening mood (1-10)', 'number', '1', '1', '10'],
    ['Energy_Level', 'Energy level (1-10)', 'number', '1', '1', '10'],
    ['Productivity_Hours', 'Productive hours', 'number', '0.1', '0', '24'],
    ['Tasks_Completed', 'Tasks completed', 'number', '1', '0', '1000'],
    ['Water_Glasses', 'Water glasses', 'number', '1', '0', '100'],
    ['Screen_Time', 'Screen time (hours)', 'number', '0.1', '0', '24'],
]

export const EntryForm = ({ onAnalyze, trackedCount = 0 }) => {
    const [entry, setEntry] = useState(createInitialEntry)
    const [pendingEntries, setPendingEntries] = useState([])
    const [analyzing, setAnalyzing] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const update = (key, value) => setEntry(current => ({ ...current, [key]: value }))

    const removePending = (idxToRemove) => {
        setPendingEntries(current => current.filter((_, idx) => idx !== idxToRemove))
    }

    const submit = async (event) => {
        event.preventDefault()
        setMessage('')
        setError('')
        setPendingEntries(current => [...current, entry])
        setEntry(createInitialEntry())
        setMessage('Entry queued. Click Analyze when ready.')
    }

    const analyze = async () => {
        setAnalyzing(true)
        setMessage('')
        setError('')
        try {
            const result = await onAnalyze(pendingEntries)
            setPendingEntries([])
            setMessage(
                result?.mode === 'local'
                    ? 'Analysis complete. Saved in browser storage.'
                    : 'Analysis complete. Dashboard updated.'
            )
        } catch (analyzeError) {
            setError(analyzeError.message)
        } finally {
            setAnalyzing(false)
        }
    }

    const canAnalyze = (pendingEntries.length > 0 || trackedCount > 0) && !analyzing
    const analyzeLabel = analyzing
        ? 'Analyzing...'
        : pendingEntries.length
            ? `Analyze ${pendingEntries.length} entr${pendingEntries.length === 1 ? 'y' : 'ies'}`
            : `Analyze ${trackedCount} saved entr${trackedCount === 1 ? 'y' : 'ies'}`

    return (
        <motion.section
            className="entry-panel"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
        >
            <div className="panel-title">Daily habit entry</div>
            <p className="panel-subtitle">Save one or more entries, or analyze your existing habit log right away.</p>

            <form onSubmit={submit}>
                <div className="field-grid">
                    <label className="field">
                        Date
                        <input required type="date" value={entry.Date} onChange={event => update('Date', event.target.value)} />
                    </label>
                    {fields.map(([key, label, type, step, min, max]) => (
                        <label
                            key={key}
                            className="field"
                        >
                            {label}
                            <input
                                required={key !== 'Bedtime' && key !== 'Wake_Time' && key !== 'Exercise_Type'}
                                type={type}
                                step={step}
                                min={min}
                                max={max}
                                value={entry[key]}
                                onChange={event => update(key, event.target.value)}
                            />
                        </label>
                    ))}
                    <label className="field">
                        Exercise
                        <select value={entry.Exercise} onChange={event => update('Exercise', event.target.value)}>
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                        </select>
                    </label>
                    <label className="field field-wide">
                        Notes
                        <textarea rows="2" value={entry.Notes} onChange={event => update('Notes', event.target.value)} />
                    </label>
                </div>

                <AnimatePresence>
                    {pendingEntries.length > 0 && (
                        <motion.div
                            className="pending-list"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            {pendingEntries.map((pending, idx) => (
                                <motion.span
                                    key={`${pending.Date}-${idx}`}
                                    className="pending-chip"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.05 }}
                                >
                                    <span>{pending.Date}</span>
                                    <button
                                        type="button"
                                        className="pending-chip-remove"
                                        onClick={() => removePending(idx)}
                                        aria-label={`Remove pending entry for ${pending.Date}`}
                                    >
                                        ×
                                    </button>
                                </motion.span>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="actions">
                    <motion.button
                        className="btn btn-save"
                        disabled={analyzing}
                        type="submit"
                        whileTap={{ scale: 0.97 }}
                    >
                        Save entry
                    </motion.button>
                    <motion.button
                        className="btn btn-analyze"
                        disabled={!canAnalyze}
                        onClick={analyze}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                    >
                        {analyzeLabel}
                    </motion.button>
                    <AnimatePresence mode="wait">
                        {message && (
                            <motion.p
                                key="msg"
                                className="status-message"
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0 }}
                            >
                                {message}
                            </motion.p>
                        )}
                        {error && (
                            <motion.p
                                key="err"
                                className="status-error"
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0 }}
                            >
                                {error}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>
            </form>
        </motion.section>
    )
}
