import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export const TrendChart = ({ data }) => {
    return (
        <div className="bg-gradient-to-b from-dark-800 to-dark-700 border border-slate-700 rounded-lg p-4 shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Sleep, Mood & Energy Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="date" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    <Line
                        type="monotone"
                        dataKey="sleep"
                        stroke="#7dffce"
                        strokeWidth={2}
                        dot={false}
                        name="Sleep (hours)"
                    />
                    <Line
                        type="monotone"
                        dataKey="mood"
                        stroke="#5ea8ff"
                        strokeWidth={2}
                        dot={false}
                        name="Mood (1-10)"
                    />
                    <Line
                        type="monotone"
                        dataKey="energy"
                        stroke="#ffd166"
                        strokeWidth={2}
                        dot={false}
                        name="Energy (1-10)"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}
