import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', glow = false, pulse = false, onClick, noBorder = false }) {
    return (
        <motion.div
            whileHover={{ y: -2, transition: { duration: 0.3 } }}
            className={`
        glass-panel p-5 card-hover
        ${glow ? 'neon-border-active' : noBorder ? '' : 'neon-border'}
        ${pulse ? 'device-pulse' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
            onClick={onClick}
        >
            {children}
        </motion.div>
    );
}
