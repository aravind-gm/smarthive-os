import { motion } from 'framer-motion';
import {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart,
    CartesianGrid, Legend
} from 'recharts';
import { BarChart3, TrendingDown, Zap, DollarSign } from 'lucide-react';
import { useStore } from '../store/useStore';

function CustomTooltip({ active, payload, label, unit = 'kWh' }) {
    if (active && payload && payload.length) {
        return (
            <div className="glass-panel px-4 py-2 border-accent-cyan/20 text-[10px] uppercase font-semibold">
                <div className="text-gray-400 mb-1">{label}</div>
                {payload.map((p, i) => (
                    <div key={i} className="flex items-center gap-2 font-mono" style={{ color: p.color || '#00F0FF' }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color || '#00F0FF' }} />
                        {p.name}: <span className="font-bold">{p.value} {unit}</span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
}

export default function Energy() {
    const energy = useStore((s) => s.energy);

    const PIE_COLORS = ['#00F0FF', '#FFD700', '#FF4057', '#00FF88', '#A855F7'];

    return (
        <div className="pb-8">

            <div className="flex items-center gap-3 mb-6">
                <BarChart3 size={24} className="text-accent-cyan shadow-glow-cyan drop-shadow-[0_0_12px_rgba(0,240,255,0.6)]" />
                <h1 className="text-2xl font-light font-display text-white tracking-widest uppercase">Energy <span className="font-bold text-accent-cyan">Analytics</span></h1>
            </div>

            {/* Top Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="glass-panel p-6 flex flex-col justify-center border-t-2 border-t-accent-cyan">
                    <div className="flex items-center gap-2 mb-2">
                        <Zap size={14} className="text-accent-cyan" />
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Today</span>
                    </div>
                    <div className="text-4xl font-light font-mono text-white tracking-widest">{energy.totalToday} <span className="text-sm text-gray-500 font-sans">kWh</span></div>
                </div>

                <div className="glass-panel p-6 flex flex-col justify-center border-t-2 border-t-accent-gold">
                    <div className="flex items-center gap-2 mb-2">
                        <DollarSign size={14} className="text-accent-gold" />
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Projected Savings</span>
                    </div>
                    <div className="text-4xl font-light font-mono text-accent-gold tracking-widest text-glow-gold">{energy.projectedSavings}<span className="text-2xl">%</span></div>
                </div>

                <div className="glass-panel p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingDown size={14} className="text-status-online" />
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Daily Avg</span>
                    </div>
                    <div className="text-4xl font-light font-mono text-white tracking-widest">{energy.avgDaily} <span className="text-sm text-gray-500 font-sans">kWh</span></div>
                </div>

                <div className="glass-panel p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2">
                        <BarChart3 size={14} className="text-[#A855F7]" />
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Monthly Est</span>
                    </div>
                    <div className="text-4xl font-light font-mono text-white tracking-widest">{energy.monthlyTotal} <span className="text-sm text-gray-500 font-sans">kWh</span></div>
                </div>
            </div>

            {/* Main Area Chart */}
            <div className="glass-panel-deep p-6 mb-6">
                <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-6">Daily Usage — Hourly Breakdown</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={energy.daily || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorCyanDaily" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#00F0FF" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                            <XAxis dataKey="hour" stroke="#444" tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                            <YAxis stroke="#444" tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
                            <Area
                                type="monotone"
                                dataKey="usage"
                                stroke="#00F0FF"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorCyanDaily)"
                                style={{ filter: 'drop-shadow(0 0 8px rgba(0,240,255,0.5))' }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-panel p-6">
                    <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-6">Weekly Comparison</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={energy.weekly || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis dataKey="day" stroke="#444" tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                                <YAxis stroke="#444" tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#666' }} />
                                <Bar dataKey="thisWeek" name="This Week" fill="#00F0FF" radius={[4, 4, 0, 0]} style={{ filter: 'drop-shadow(0 0 4px rgba(0,240,255,0.3))' }} />
                                <Bar dataKey="lastWeek" name="Last Week" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel p-6">
                    <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-6">Consumption by Device</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={energy.byDevice || []}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={4}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {(energy.byDevice || []).map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={PIE_COLORS[index % PIE_COLORS.length]}
                                            style={{ filter: `drop-shadow(0 0 6px ${PIE_COLORS[index % PIE_COLORS.length]}80)` }}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip unit="%" />} />
                                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

        </div>
    );
}
