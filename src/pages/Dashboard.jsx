import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Lightbulb, Snowflake, Fan, Lock, Camera, Thermometer, Plug, Speaker,
    Zap, Cloud, Moon, Droplets, Wind, Home, Shield, Music, Activity, Eye, Sun
} from 'lucide-react';
import ToggleSwitch from '../components/shared/ToggleSwitch';
import StatusRing from '../components/shared/StatusRing';
import GlowButton from '../components/shared/GlowButton';
import { useStore } from '../store/useStore';

const iconMap = { Lightbulb, Snowflake, Fan, Lock, Camera, Thermometer, Plug, Speaker };

// Transparent render of a modern house for the center preview
const HOUSE_RENDER = 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&q=80'; // Using a clean house image

/* ────────────── DIGITAL CLOCK ────────────── */
function DigitalClock() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const t = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(t);
    }, []);

    const hours = String(time.getHours()).padStart(2, '0');
    const minutes = String(time.getMinutes()).padStart(2, '0');

    return (
        <div className="flex items-center gap-4">
            <div className="flex items-baseline gap-1">
                <span className="text-5xl font-light font-display text-white tracking-widest">{hours}</span>
                <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-5xl font-light font-display text-accent-cyan/80"
                >:</motion.span>
                <span className="text-5xl font-light font-display text-white tracking-widest">{minutes}</span>
            </div>
            <div className="h-10 w-[1px] bg-white/10" />
            <div>
                <div className="text-[10px] text-accent-cyan uppercase tracking-widest font-mono font-semibold mb-1">LOCAL NETWORK ACTIVE</div>
                <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-status-online shadow-glow-green animate-pulse" />
                    <span className="text-xs text-gray-400">All systems optimal</span>
                </div>
            </div>
        </div>
    );
}

/* ────────────── WEATHER WIDGET ────────────── */
function WeatherWidget() {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel p-5"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Cloud size={14} className="text-accent-cyan" />
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Climate</span>
                </div>
            </div>

            <div className="flex items-center justify-between mb-4">
                <div>
                    <div className="text-5xl font-light text-white font-mono">27°</div>
                    <div className="text-sm text-accent-gold mt-1 drop-shadow-md">Clear Night</div>
                </div>
                <div className="relative w-16 h-16 flex items-center justify-center">
                    <div className="absolute inset-0 bg-accent-gold/20 blur-xl rounded-full" />
                    <Moon size={36} className="text-accent-gold relative z-10" strokeWidth={1.5} />
                </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.04]">
                <div className="flex items-center gap-1.5">
                    <Droplets size={12} className="text-blue-400" />
                    <span className="text-[10px] font-mono text-gray-400">72%</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Wind size={12} className="text-gray-400" />
                    <span className="text-[10px] font-mono text-gray-400">8km/h</span>
                </div>
            </div>
        </motion.div>
    );
}

/* ────────────── FLOATING DEVICE COMPONENT ────────────── */
function FloatingDevice({ device, delay }) {
    const toggleDevice = useStore((s) => s.toggleDevice);
    const Icon = iconMap[device.icon] || Lightbulb;
    const isOn = device.status;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel card-hover group cursor-pointer overflow-hidden p-4 relative"
            style={{
                background: isOn ? 'rgba(0, 240, 255, 0.05)' : 'rgba(26, 26, 34, 0.4)',
                borderColor: isOn ? 'rgba(0, 240, 255, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                boxShadow: isOn ? '0 8px 32px rgba(0, 240, 255, 0.1), inset 0 0 20px rgba(0, 240, 255, 0.05)' : '',
            }}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="relative">
                    <StatusRing value={isOn ? 100 : 0} size={42} strokeWidth={2} color={isOn ? '#00F0FF' : '#555'} animate={isOn} />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Icon size={18} className={isOn ? 'text-accent-cyan drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]' : 'text-gray-600'} />
                    </div>
                </div>
                <ToggleSwitch isOn={isOn} onToggle={() => toggleDevice(device.id)} size="sm" />
            </div>

            <h3 className={`text-sm font-semibold mb-1 transition-colors ${isOn ? 'text-white' : 'text-gray-400'}`}>
                {device.name}
            </h3>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">{device.room}</div>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
                <div className="flex items-center gap-1.5">
                    <Activity size={10} className={isOn ? 'text-accent-cyan' : 'text-gray-600'} />
                    <span className={`text-[10px] font-mono ${isOn ? 'text-accent-cyan/80' : 'text-gray-600'}`}>{device.latency}ms</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Zap size={10} className={isOn ? 'text-accent-gold' : 'text-gray-600'} />
                    <span className={`text-[10px] font-mono ${isOn ? 'text-accent-gold/80' : 'text-gray-600'}`}>{isOn ? device.power : 0}W</span>
                </div>
            </div>

            {isOn && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: 'inset 0 0 15px rgba(0,240,255,0.1)' }} />
            )}
        </motion.div>
    );
}

/* ════════════════ MAIN DASHBOARD ════════════════ */
export default function Dashboard() {
    const devices = useStore((s) => s.devices);

    // Split devices for left/right panels
    const leftDevices = devices.slice(0, 3);
    const rightDevices = devices.slice(3, 6);

    return (
        <div className="relative min-h-[calc(100vh-2rem)] flex flex-col pt-4">

            {/* ── Background Glows ── */}
            <div className="absolute inset-0 -mx-8 overflow-hidden pointer-events-none bg-ambient-glow" />

            {/* ── Header ── */}
            <div className="relative z-10 flex items-center justify-between mb-8">
                <DigitalClock />
                <div className="flex items-center gap-3">
                    <GlowButton color="cyan" active className="!px-6">
                        <Shield size={14} /> Security Active
                    </GlowButton>
                </div>
            </div>

            {/* ── Core Layout: 3 Columns ── */}
            <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 items-center">

                {/* LEFT PANEL */}
                <div className="col-span-12 lg:col-span-3 space-y-4">
                    <WeatherWidget />
                    <div className="flex items-center gap-2 mt-8 mb-4">
                        <div className="w-8 h-[1px] bg-accent-cyan/30" />
                        <span className="text-[10px] text-accent-cyan uppercase tracking-widest font-semibold flex-1">Living Spaces</span>
                    </div>
                    {leftDevices.map((d, i) => <FloatingDevice key={d.id} device={d} delay={0.2 + i * 0.1} />)}
                </div>

                {/* CENTER PANEL: 3D House Preview */}
                <div className="col-span-12 lg:col-span-6 relative flex flex-col items-center justify-center h-full min-h-[500px]">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full aspect-[4/3] max-w-2xl"
                    >
                        {/* Soft backdrop glow behind house */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent-cyan/10 blur-[100px] rounded-full" />

                        <div className="relative w-full h-full rounded-3xl overflow-hidden glass-panel-deep border-none mix-blend-screen opacity-80"
                            style={{
                                maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
                                WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
                            }}
                        >
                            <img
                                src={HOUSE_RENDER}
                                alt="3D House Render"
                                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 hover:contrast-100 transition-all duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-base/50" />
                        </div>

                        {/* Floating Info overlays on the house image */}
                        <div className="absolute top-1/4 left-10 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse shadow-glow-cyan" />
                            <div className="glass-panel px-3 py-1 text-[10px] font-mono text-cyan-200">22°C // INDOOR</div>
                        </div>

                        <div className="absolute bottom-1/4 right-10 flex items-center gap-2">
                            <div className="glass-panel px-3 py-1 text-[10px] font-mono text-status-online">MOTION SECURE</div>
                            <div className="w-2 h-2 rounded-full bg-status-online animate-pulse shadow-glow-green" />
                        </div>

                    </motion.div>

                    {/* Quick Scenes at bottom center */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4 w-full justify-center">
                        {[
                            { label: 'Home', icon: Home, color: 'cyan' },
                            { label: 'Away', icon: Shield, color: 'orange' },
                            { label: 'Cinema', icon: Music, color: 'gold' },
                            { label: 'Night', icon: Moon, color: 'default' },
                        ].map((scene, i) => (
                            <motion.div
                                key={scene.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                            >
                                <GlowButton color={scene.color} active={scene.label === 'Home'} className="!px-6 !py-3">
                                    <scene.icon size={16} /> {scene.label}
                                </GlowButton>
                            </motion.div>
                        ))}
                    </div>

                </div>

                {/* RIGHT PANEL */}
                <div className="col-span-12 lg:col-span-3 space-y-4">
                    <div className="glass-panel p-5">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold flex-1">System Health</span>
                            <span className="text-xl font-light font-mono text-accent-cyan">99.8%</span>
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-accent-cyan w-[99.8%] shadow-glow-cyan" />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 mt-8 mb-4">
                        <span className="text-[10px] text-accent-cyan uppercase tracking-widest font-semibold flex-1 text-right">Perimeter</span>
                        <div className="w-8 h-[1px] bg-accent-cyan/30" />
                    </div>
                    {rightDevices.map((d, i) => <FloatingDevice key={d.id} device={d} delay={0.3 + i * 0.1} />)}
                </div>

            </div>
        </div>
    );
}
