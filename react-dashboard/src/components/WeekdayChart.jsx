import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export const WeekdayChart = ({ data }) => {
    return (
        <div className="bg-gradient-to-b from-dark-800 to-dark-700 border border-slate-700 rounded-lg p-4 shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Weekday Patterns</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="day" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="sleep" fill="#7dffce" name="Sleep (hours)" />
                    <Bar dataKey="productivity" fill="#5ea8ff" name="Productivity (hours)" />
                    <Bar dataKey="mood" fill="#ffd166" name="Mood (1-10)" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
