import { motion } from 'framer-motion';
import { ChevronRight, Shield, Zap, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import GlowButton from '../components/shared/GlowButton';

const HERO_IMG = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000&q=100';

export default function HomeHero() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-base flex flex-col justify-center">

            {/* ── Background 3D Render Image ── */}
            <div className="absolute inset-0 z-0">
                <motion.img
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    src={HERO_IMG}
                    alt="Premium Smart Home"
                    className="w-full h-full object-cover"
                />
                {/* Gradients for depth and legibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-base via-base/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-base/40" />
            </div>

            {/* ── Foreground Content ── */}
            <div className="relative z-10 px-8 lg:px-20 max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-cyan/20 bg-accent-cyan/10 backdrop-blur-md mb-6 shadow-glow-cyan-sm">
                        <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse shadow-glow-cyan" />
                        <span className="text-[10px] uppercase tracking-widest font-mono text-accent-cyan font-bold">Local-First Network Online</span>
                    </div>

                    <h1 className="text-6xl lg:text-8xl font-display font-light text-white leading-[1.1] mb-2 tracking-tight">
                        YOUR HOME.<br />
                        <span className="font-bold text-glow-cyan">YOUR DATA.</span>
                    </h1>
                    <p className="text-xl lg:text-2xl text-gray-400 font-light mb-10 max-w-xl">
                        Experience the ultimate, fully local smart home operating system. No cloud dependencies. No compromises.
                    </p>

                    <div className="flex items-center gap-5">
                        <GlowButton color="cyan" onClick={() => navigate('/dashboard')} className="px-8 py-4 text-sm scale-110">
                            Explore Dashboard <ChevronRight size={16} />
                        </GlowButton>

                        <button className="flex items-center gap-2 px-6 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-white/5 border border-white/10 backdrop-blur-md">
                            <Zap size={16} className="text-accent-gold" /> Watch Demo
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* ── Floating Widgets Overlay ── */}
            <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 z-10 pointer-events-none">

                {/* Floating 1: Weather */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="glass-panel p-4 w-64 translate-x-12"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mb-1">Outdoor</div>
                            <div className="text-4xl font-light font-mono text-white">27°</div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-gold to-yellow-200 opacity-80 shadow-glow-gold" />
                    </div>
                </motion.div>

                {/* Floating 2: Security */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="glass-panel p-4 w-72"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-status-online/10 flex items-center justify-center border border-status-online/20 shadow-glow-green">
                            <Shield size={18} className="text-status-online" />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white uppercase tracking-wider">Perimeter Secure</div>
                            <div className="text-[10px] text-gray-400 font-mono">0 INTRUSIONS DETECTED</div>
                        </div>
                    </div>
                </motion.div>

                {/* Floating 3: Scene */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="glass-panel p-4 w-64 translate-x-8"
                >
                    <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-300">Active Scene</span>
                        <span className="text-[10px] font-mono text-accent-cyan px-2 py-1 rounded bg-accent-cyan/10 border border-accent-cyan/20">EVENING</span>
                    </div>
                </motion.div>

            </div>

        </div>
    );
}
