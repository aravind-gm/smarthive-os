import { motion } from 'framer-motion';

export default function StatusRing({ value = 75, size = 56, strokeWidth = 3, color = '#00F0FF', animate = true }) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const dashoffset = circumference - (value / 100) * circumference;

    // Extract RGB for glow filter
    const isOrange = color.toUpperCase() === '#FF8C42';
    const rgb = isOrange ? '255, 140, 66' : '0, 240, 255';

    return (
        <div className="relative" style={{ width: size, height: size }}>
            {/* Outer Glow container */}
            <svg width={size} height={size} className={animate ? 'animate-spin-slow' : ''} style={{ filter: `drop-shadow(0 0 8px rgba(${rgb}, 0.4))` }}>
                {/* Background Track */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth={strokeWidth}
                />
                {/* Animated Progress Track */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: dashoffset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${size / 2} ${size / 2})`}
                />
            </svg>
        </div>
    );
}
