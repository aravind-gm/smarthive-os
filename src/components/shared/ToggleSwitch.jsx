import { motion } from 'framer-motion';

export default function ToggleSwitch({ isOn, onToggle, size = 'md', color = 'cyan' }) {
    const sizes = {
        sm: { w: 36, h: 20, dot: 14, translate: 16 },
        md: { w: 44, h: 24, dot: 18, translate: 20 },
        lg: { w: 52, h: 28, dot: 22, translate: 24 },
    };
    const s = sizes[size] || sizes.md;

    const hexColor = color === 'orange' ? '#FF8C42' : '#00F0FF';
    const rgbColor = color === 'orange' ? '255, 140, 66' : '0, 240, 255';

    return (
        <button
            onClick={(e) => {
                e.stopPropagation();
                onToggle?.();
            }}
            className="relative rounded-full transition-colors duration-400 focus:outline-none"
            style={{
                width: s.w,
                height: s.h,
                background: isOn ? `rgba(${rgbColor}, 0.2)` : 'rgba(26, 26, 34, 0.8)',
                border: `1px solid ${isOn ? `rgba(${rgbColor}, 0.4)` : 'rgba(255,255,255,0.08)'}`,
                boxShadow: isOn ? `inset 0 0 10px rgba(${rgbColor}, 0.2), 0 0 15px rgba(${rgbColor}, 0.15)` : 'inset 0 2px 4px rgba(0,0,0,0.5)',
            }}
        >
            <motion.div
                layout
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="absolute rounded-full flex items-center justify-center"
                style={{
                    width: s.dot,
                    height: s.dot,
                    top: (s.h - s.dot) / 2 - 1,
                    left: isOn ? s.translate : 3,
                    backgroundColor: isOn ? hexColor : '#555566',
                    boxShadow: isOn
                        ? `0 0 10px rgba(${rgbColor}, 0.6), 0 0 20px rgba(${rgbColor}, 0.3)`
                        : '0 2px 4px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.2)',
                }}
            >
                {isOn && <div className="w-1.5 h-1.5 rounded-full bg-white opacity-80" />}
            </motion.div>
        </button>
    );
}
