export const CorrelationTable = ({ correlations }) => {
    const getInterpretation = (value) => {
        const num = parseFloat(value)
        if (num > 0.5) return 'Strong positive'
        if (num > 0.3) return 'Moderate positive'
        if (num > -0.3 && num < 0.3) return 'Weak/None'
        if (num < -0.3) return 'Negative'
        return 'No relationship'
    }

    return (
        <div className="bg-gradient-to-b from-dark-800 to-dark-700 border border-slate-700 rounded-lg p-4 shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Habit Correlations</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-600">
                            <th className="text-left py-2 px-3 text-slate-400">Habit Pair</th>
                            <th className="text-center py-2 px-3 text-slate-400">Correlation</th>
                            <th className="text-left py-2 px-3 text-slate-400">Interpretation</th>
                        </tr>
                    </thead>
                    <tbody>
                        {correlations.map((item, idx) => (
                            <tr key={idx} className="border-b border-slate-700 hover:bg-dark-700 transition">
                                <td className="py-3 px-3">{item.label}</td>
                                <td className="text-center py-3 px-3 font-mono text-accent-blue">{item.value}</td>
                                <td className="py-3 px-3 text-slate-300">{getInterpretation(item.value)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="text-xs text-slate-400 mt-3">Near +1 = strong positive, near -1 = opposite trend</p>
        </div>
    )
}
