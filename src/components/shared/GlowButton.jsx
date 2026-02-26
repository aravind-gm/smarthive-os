import { motion } from 'framer-motion';

export default function GlowButton({ children, onClick, active, color = 'cyan', className = '' }) {
    const colors = {
        cyan: { bg: 'rgba(0,240,255,0.1)', border: 'rgba(0,240,255,0.3)', text: '#00F0FF', shadow: '0 0 15px rgba(0,240,255,0.2)' },
        gold: { bg: 'rgba(201,162,39,0.1)', border: 'rgba(201,162,39,0.3)', text: '#C9A227', shadow: '0 0 15px rgba(201,162,39,0.2)' },
        orange: { bg: 'rgba(255,140,66,0.15)', border: 'rgba(255,140,66,0.4)', text: '#FF8C42', shadow: '0 0 15px rgba(255,140,66,0.25)' },
        default: { bg: 'rgba(255,255,255,0.03)', border: 'rgba(255,255,255,0.1)', text: '#E0E0E8', shadow: 'none' }
    };

    const style = active ? colors[color] : colors.default;

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`relative px-5 py-2.5 rounded-xl font-semibold uppercase tracking-wider text-xs transition-all duration-300 overflow-hidden ${className}`}
            style={{
                background: style.bg,
                border: `1px solid ${style.border}`,
                color: style.text,
                boxShadow: active ? style.shadow : '0 4px 12px rgba(0,0,0,0.2)',
            }}
        >
            {/* Soft inner glow on active */}
            {active && (
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ boxShadow: `inset 0 0 12px ${style.border}` }}
                />
            )}
            <div className="relative z-10 flex items-center justify-center gap-2">
                {children}
            </div>
        </motion.button>
    );
}
