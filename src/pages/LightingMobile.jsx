import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Lightbulb, Check, Palette, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ToggleSwitch from '../components/shared/ToggleSwitch';

export default function LightingMobile() {
    const navigate = useNavigate();
    const [isOn, setIsOn] = useState(true);
    const [brightness, setBrightness] = useState(85);
    const [activeMode, setActiveMode] = useState('warm');

    const modes = [
        { id: 'warm', label: 'Warm', icon: Lightbulb },
        { id: 'color', label: 'Color', icon: Palette },
        { id: 'night', label: 'Night', icon: Moon },
    ];

    return (
        <div className="relative min-h-[calc(100vh-2rem)] flex flex-col items-center justify-center max-w-sm mx-auto p-6">

            {/* ── Background Gradients ── */}
            <div className="absolute inset-0 bg-base -m-10 z-0" />
            <div
                className="absolute inset-0 -m-10 z-0 opacity-40 transition-opacity duration-700"
                style={{
                    background: isOn
                        ? 'radial-gradient(circle at 50% 30%, rgba(255,140,66,0.3) 0%, rgba(26,18,14,0.9) 70%)'
                        : 'radial-gradient(circle at 50% 30%, rgba(85,85,102,0.1) 0%, var(--bg-base) 70%)'
                }}
            />

            <div className="relative z-10 w-full flex-1 flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-12 mt-4">
                    <button onClick={() => navigate('/dashboard')} className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors">
                        <ChevronLeft size={24} />
                    </button>
                    <div className="text-sm font-semibold tracking-wider uppercase text-white scale-110">Living Room Light</div>
                    <div className="w-8" /> {/* Balance */}
                </div>

                {/* Circular Slider Area */}
                <div className="flex-1 flex flex-col items-center justify-center relative -mt-10">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', damping: 20 }}
                        className="relative w-64 h-64 rounded-full flex items-center justify-center"
                        style={{
                            background: isOn ? 'rgba(255,140,66,0.05)' : 'rgba(255,255,255,0.02)',
                            boxShadow: isOn
                                ? 'inset 0 0 40px rgba(255,140,66,0.1), 0 0 60px rgba(255,140,66,0.15)'
                                : 'inset 0 0 20px rgba(255,255,255,0.03)',
                            border: `1px solid ${isOn ? 'rgba(255,140,66,0.2)' : 'rgba(255,255,255,0.05)'}`
                        }}
                    >
                        {/* Center Value */}
                        <div className="flex flex-col items-center">
                            <span className={`text-6xl font-light font-display transition-colors duration-500 ${isOn ? 'text-white text-glow-orange' : 'text-gray-600'}`}>
                                {isOn ? brightness : '0'}
                                <span className="text-3xl">%</span>
                            </span>
                            <span className={`text-xs uppercase tracking-widest mt-2 transition-colors ${isOn ? 'text-accent-orange' : 'text-gray-600'}`}>
                                Brightness
                            </span>
                        </div>

                        {/* Simulated Ring Progress (Visual only for mockup) */}
                        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                            <circle
                                cx="128" cy="128" r="126"
                                stroke={isOn ? 'url(#orangeGlow)' : 'rgba(255,255,255,0.05)'}
                                strokeWidth="4"
                                fill="none"
                                strokeDasharray="791"
                                strokeDashoffset={isOn ? 791 - (brightness / 100) * 791 : 791}
                                strokeLinecap="round"
                                style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.5s ease' }}
                            />
                            <defs>
                                <linearGradient id="orangeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#FF8C42" />
                                    <stop offset="100%" stopColor="#FFD700" />
                                </linearGradient>
                            </defs>
                        </svg>

                        {/* Slider Knob */}
                        {isOn && (
                            <motion.div
                                className="absolute w-8 h-8 rounded-full bg-white shadow-glow-orange cursor-pointer"
                                style={{
                                    top: '-16px',
                                    left: '112px',
                                }}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className="w-full h-full rounded-full border-4 border-accent-orange/30" />
                            </motion.div>
                        )}
                    </motion.div>

                    <div className="mt-12 flex flex-col items-center gap-4">
                        <ToggleSwitch isOn={isOn} onToggle={() => setIsOn(!isOn)} size="lg" color="orange" />
                        <span className={`text-[10px] font-mono tracking-widest uppercase ${isOn ? 'text-accent-orange/80' : 'text-gray-600'}`}>
                            Device Power
                        </span>
                    </div>
                </div>

                {/* Bottom Modes */}
                <div className="mt-auto pt-8">
                    <div className="grid grid-cols-3 gap-3">
                        {modes.map((mode) => (
                            <button
                                key={mode.id}
                                onClick={() => isOn && setActiveMode(mode.id)}
                                disabled={!isOn}
                                className={`flex flex-col items-center gap-2 py-4 rounded-2xl transition-all duration-300 ${!isOn && 'opacity-50 cursor-not-allowed'}`}
                                style={{
                                    background: activeMode === mode.id && isOn ? 'rgba(255,140,66,0.1)' : 'rgba(26,26,34,0.6)',
                                    border: `1px solid ${activeMode === mode.id && isOn ? 'rgba(255,140,66,0.3)' : 'rgba(255,255,255,0.05)'}`,
                                    boxShadow: activeMode === mode.id && isOn ? '0 0 20px rgba(255,140,66,0.15)' : 'none'
                                }}
                            >
                                <mode.icon size={20} className={activeMode === mode.id && isOn ? 'text-accent-orange' : 'text-gray-500'} />
                                <span className={`text-[10px] uppercase tracking-wider font-semibold ${activeMode === mode.id && isOn ? 'text-white' : 'text-gray-500'}`}>
                                    {mode.label}
                                </span>
                                {activeMode === mode.id && isOn && (
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent-orange shadow-glow-orange mt-1" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
