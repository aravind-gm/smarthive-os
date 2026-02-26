export default function MetricBadge({ label, value, unit = '', color = '#00F0FF', icon: Icon }) {
    return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface/60 border border-white/[0.04]">
            {Icon && <Icon size={14} style={{ color }} />}
            <span className="text-[11px] text-gray-500 uppercase tracking-wider">{label}</span>
            <span className="text-sm font-mono font-semibold" style={{ color }}>
                {value}{unit && <span className="text-[10px] ml-0.5 text-gray-500">{unit}</span>}
            </span>
        </div>
    );
}
