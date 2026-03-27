export const DashboardCard = ({ title, value, className = '', icon = null }) => {
    return (
        <div className={`bg-gradient-to-b from-dark-800 to-dark-700 border border-slate-700 rounded-lg p-4 shadow-lg ${className}`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-slate-400 text-sm font-medium">{title}</p>
                    <p className="text-2xl font-bold mt-2 text-accent-teal">{value}</p>
                </div>
                {icon && <div className="text-3xl opacity-20">{icon}</div>}
            </div>
        </div>
    )
}
