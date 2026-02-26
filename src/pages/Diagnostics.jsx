import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Cpu, Clock, Wifi, Battery, Code2, Radio } from 'lucide-react';
import GlassCard from '../components/shared/GlassCard';
import StatusRing from '../components/shared/StatusRing';
import { useStore } from '../store/useStore';

function formatUptime(seconds) {
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (d > 0) return `${d}d ${h}h ${m}m`;
    return `${h}h ${m}m`;
}

function timeAgo(ts) {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 5) return 'Just now';
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
}

// Generate mock latency history
function genLatencyHistory(base) {
    return Array.from({ length: 20 }, (_, i) => ({
        t: `${20 - i}s`,
        v: Math.max(1, base + Math.floor(Math.random() * 10 - 5)),
    }));
}

const LatencyTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="glass-panel px-3 py-2 text-xs">
            <span className="text-gray-400">{label}: </span>
            <span className="text-accent-cyan font-mono font-semibold">{payload[0].value}</span>
            <span className="text-gray-500">ms</span>
        </div>
    );
};

function DeviceDiagCard({ device, index }) {
    const isOn = device.status;
    const latencyData = genLatencyHistory(device.latency);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
        >
            <GlassCard glow={isOn} className={`${isOn ? 'neon-border-active' : ''}`}>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <StatusRing value={device.signal} size={40} strokeWidth={2.5} color={isOn ? '#00F0FF' : '#3A3A44'} animate={isOn} />
                        <div>
                            <h3 className={`text-sm font-semibold ${isOn ? 'text-white' : 'text-gray-500'}`}>{device.name}</h3>
                            <span className="text-[10px] text-gray-600 uppercase tracking-wider">{device.room}</span>
                        </div>
                    </div>
                    <div className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider ${isOn ? 'bg-status-online/10 text-status-online border border-status-online/20' : 'bg-gray-800 text-gray-500 border border-gray-700'}`}>
                        {isOn ? 'Online' : 'Offline'}
                    </div>
                </div>

                {/* Metrics grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-base/40">
                        <Clock size={12} className="text-gray-600" />
                        <div>
                            <div className="text-[9px] text-gray-600 uppercase">Uptime</div>
                            <div className="text-xs font-mono text-gray-300">{formatUptime(device.uptime)}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-base/40">
                        <Wifi size={12} className="text-gray-600" />
                        <div>
                            <div className="text-[9px] text-gray-600 uppercase">Latency</div>
                            <div className="text-xs font-mono text-accent-cyan">{device.latency}ms</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-base/40">
                        <Battery size={12} className="text-gray-600" />
                        <div>
                            <div className="text-[9px] text-gray-600 uppercase">Battery</div>
                            <div className={`text-xs font-mono ${device.battery ? (device.battery > 50 ? 'text-status-online' : 'text-status-warning') : 'text-gray-600'}`}>
                                {device.battery ? `${device.battery}%` : 'N/A'}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-base/40">
                        <Code2 size={12} className="text-gray-600" />
                        <div>
                            <div className="text-[9px] text-gray-600 uppercase">Firmware</div>
                            <div className="text-xs font-mono text-gray-300">{device.firmware}</div>
                        </div>
                    </div>
                </div>

                {/* Latency chart */}
                <div className="mb-2">
                    <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">Latency History</div>
                    <ResponsiveContainer width="100%" height={80}>
                        <LineChart data={latencyData}>
                            <Line type="monotone" dataKey="v" stroke="#00F0FF" strokeWidth={1.5} dot={false} />
                            <XAxis dataKey="t" hide />
                            <YAxis hide domain={['auto', 'auto']} />
                            <Tooltip content={<LatencyTooltip />} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.03]">
                    <div className="flex items-center gap-1">
                        <Radio size={10} className="text-gray-600" />
                        <span className="text-[10px] text-gray-600">Last heartbeat: {timeAgo(device.lastActive)}</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-600">SIG {device.signal}%</span>
                </div>
            </GlassCard>
        </motion.div>
    );
}

export default function Diagnostics() {
    const devices = useStore((s) => s.devices);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <Cpu size={16} className="text-accent-cyan" />
                <h2 className="text-xs heading-caps text-gray-400">Device Diagnostics</h2>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-accent-cyan/10 to-transparent" />
                <span className="text-[10px] font-mono text-gray-600">{devices.length} DEVICES</span>
            </div>

            {/* Device cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {devices.map((device, i) => (
                    <DeviceDiagCard key={device.id} device={device} index={i} />
                ))}
            </div>
        </motion.div>
    );
}
