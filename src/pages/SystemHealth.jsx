import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Cpu, HardDrive, AlertTriangle, Hexagon, Radio } from 'lucide-react';
import RadialChart from '../components/shared/RadialChart';
import { useStore } from '../store/useStore';

function SignalBar({ name, signal, status }) {
    const color = status === 'offline' ? '#555566' : signal > 70 ? '#00FF88' : signal > 40 ? '#FFB800' : '#FF4057';

    return (
        <div className="flex items-center gap-4 py-3 border-b border-white/[0.04] last:border-0 group">
            <div className="w-24 text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors">{name}</div>
            <div className="flex-1 h-1.5 bg-black/40 rounded-full overflow-hidden relative shadow-inner">
                <div
                    className="absolute left-0 top-0 bottom-0 rounded-full transition-all duration-1000"
                    style={{ width: `${signal}%`, backgroundColor: color, filter: `drop-shadow(0 0 6px ${color})` }}
                />
            </div>
            <div className="w-8 text-right text-xs font-mono" style={{ color }}>{signal}%</div>
            <div className={`w-1.5 h-1.5 rounded-full ${status === 'online' ? 'animate-pulse' : ''}`} style={{ backgroundColor: color }} />
        </div>
    );
}

function TopologyMap({ nodes }) {
    if (!nodes) return null;
    return (
        <div className="relative w-full h-[300px] flex items-center justify-center -mt-6">
            {/* Central Hub */}
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center shadow-glow-cyan mb-2 backdrop-blur-md">
                    <Cpu className="text-accent-cyan" size={24} />
                </div>
                <div className="text-[10px] text-accent-cyan font-bold tracking-widest uppercase">Hub</div>
            </div>

            {/* Orbiting nodes (simulated) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <g stroke="rgba(0,240,255,0.15)" strokeWidth="1" strokeDasharray="4 4" fill="none">
                    {nodes.map((n, i) => {
                        if (n.id === 'rpi_main') return null;
                        const angle = (i / (nodes.length - 1)) * Math.PI * 2;
                        const r = 100;
                        const cx = 350;
                        const cy = 150;
                        return (
                            <g key={n.id}>
                                <line x1="50%" y1="50%" x2={`${50 + Math.cos(angle) * 30}%`} y2={`${50 + Math.sin(angle) * 40}%`} />
                            </g>
                        );
                    })}
                </g>
            </svg>
            {nodes.map((n, i) => {
                if (n.id === 'rpi_main') return null;
                const angle = (i / (nodes.length - 1)) * Math.PI * 2;
                return (
                    <div key={n.id} className="absolute" style={{
                        left: `calc(50% + ${Math.cos(angle) * 100}px)`,
                        top: `calc(50% + ${Math.sin(angle) * 100}px)`,
                        transform: 'translate(-50%, -50%)'
                    }}>
                        <div className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-md ${n.status === 'online' ? 'bg-status-online/10 shadow-glow-green' : 'bg-red-500/10'}`}>
                            <div className={`w-2 h-2 rounded-full ${n.status === 'online' ? 'bg-status-online animate-pulse' : 'bg-red-500'}`} />
                        </div>
                        <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[8px] uppercase tracking-widest text-gray-500 whitespace-nowrap">{n.name.replace('ESP-', '')}</div>
                    </div>
                )
            })}
        </div>
    );
}

function CustomTooltip({ active, payload, label }) {
    if (active && payload && payload.length) {
        return (
            <div className="glass-panel px-4 py-2 text-[10px] font-mono shadow-glass border-accent-cyan/20">
                <div className="text-gray-400 mb-1">{label}</div>
                <div className="text-accent-cyan font-bold">{payload[0].value} msg/s</div>
            </div>
        );
    }
    return null;
}

export default function SystemHealth() {
    const health = useStore((s) => s.systemHealth);
    const nodes = health?.nodes || [];
    const mqttHistory = health?.mqttHistory || [];

    return (
        <div className="pb-8">
            <div className="flex items-center gap-3 mb-6">
                <Activity size={24} className="text-accent-cyan shadow-glow-cyan drop-shadow-[0_0_12px_rgba(0,240,255,0.6)]" />
                <h1 className="text-2xl font-light font-display text-white tracking-widest uppercase">System <span className="font-bold text-accent-cyan">Health</span></h1>
            </div>

            {/* Top Main Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="glass-panel p-6 flex flex-col items-center justify-center">
                    <RadialChart value={health.cpu || 0} size={110} strokeWidth={6} color="#00F0FF" />
                    <div className="text-[10px] text-gray-400 mt-4 uppercase tracking-widest">CPU Usage</div>
                </div>

                <div className="glass-panel p-6 flex flex-col items-center justify-center">
                    <RadialChart value={health.memory || 0} size={110} strokeWidth={6} color="#FFD700" />
                    <div className="text-[10px] text-gray-400 mt-4 uppercase tracking-widest">Memory</div>
                </div>

                <div className="glass-panel p-6 flex flex-col items-center justify-center">
                    <Cpu className="text-accent-cyan mb-4 drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]" size={32} />
                    <div className="text-4xl font-light font-mono text-white text-glow-cyan">{mqttHistory[mqttHistory.length - 1]?.rate || 0}</div>
                    <div className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest">MQTT msg/s</div>
                </div>

                <div className={`glass-panel p-6 flex flex-col items-center justify-center transition-colors ${(health.packetLoss || 0) > 1 ? 'border-red-500/30' : ''}`}>
                    <AlertTriangle className={(health.packetLoss || 0) > 1 ? 'text-status-error drop-shadow-[0_0_15px_rgba(255,64,87,0.5)]' : 'text-status-online drop-shadow-[0_0_15px_rgba(0,255,136,0.5)]'} size={32} />
                    <div className="text-4xl font-light font-mono mt-4 text-white">{health.packetLoss || 0}%</div>
                    <div className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest">Packet Loss</div>
                </div>
            </div>

            {/* Live Graph */}
            <div className="glass-panel-deep p-6 mb-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                        <Radio size={14} className="text-accent-cyan" />
                        <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">MQTT Message Rate — LIVE</h3>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-status-online animate-pulse" />
                        <span className="text-[10px] text-status-online font-mono tracking-wider">LIVE</span>
                    </div>
                </div>
                <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mqttHistory} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorCyan" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#00F0FF" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="time" stroke="#333" tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }} />
                            <YAxis stroke="#333" tick={{ fill: '#666', fontSize: 10, fontFamily: 'monospace' }} domain={['dataMin - 10', 'dataMax + 10']} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="rate" stroke="#00F0FF" strokeWidth={2} fillOpacity={1} fill="url(#colorCyan)" isAnimationActive={false} style={{ filter: 'drop-shadow(0 0 4px rgba(0,240,255,0.4))' }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom Grid: Signals & Topology */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-panel p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <HardDrive size={14} className="text-accent-gold" />
                        <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Node Signal Strength</h3>
                    </div>
                    <div>
                        {nodes.map(n => <SignalBar key={n.id} name={n.name} signal={n.signal} status={n.status} />)}
                    </div>
                </div>

                <div className="glass-panel p-6 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                        <Hexagon size={14} className="text-accent-cyan" />
                        <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Network Topology</h3>
                    </div>
                    <div className="flex-1">
                        <TopologyMap nodes={nodes} />
                    </div>
                </div>
            </div>

        </div>
    );
}
