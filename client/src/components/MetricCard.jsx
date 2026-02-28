import { HiArrowUp, HiArrowDown } from 'react-icons/hi';

const MetricCard = ({ title, value, change, changeType, icon: Icon, color, delay = 0 }) => {
    const isPositive = changeType === 'positive';

    return (
        <div
            className="metric-card p-6 group cursor-default animate-slide-up"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-slate-gray">{title}</p>
                    <p className="text-3xl font-bold text-gunmetal mt-2 tracking-tight">
                        {value}
                    </p>
                    {change !== undefined && (
                        <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                            {isPositive ? (
                                <HiArrowUp className="text-xs" />
                            ) : (
                                <HiArrowDown className="text-xs" />
                            )}
                            <span>{Math.abs(change)}%</span>
                            <span className="text-cadet-gray font-normal ml-1">vs last week</span>
                        </div>
                    )}
                </div>
                <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    style={{ backgroundColor: `${color}20` }}
                >
                    {Icon && <Icon className="text-2xl" style={{ color }} />}
                </div>
            </div>

            {/* Subtle bottom gradient line */}
            <div
                className="h-1 rounded-full mt-4 opacity-30 group-hover:opacity-60 transition-opacity"
                style={{ background: `linear-gradient(to right, ${color}, transparent)` }}
            />
        </div>
    );
};

export default MetricCard;
