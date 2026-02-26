/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                base: '#0E0E11',
                surface: {
                    DEFAULT: '#16161A',
                    light: '#1E1E24',
                    lighter: '#26262E',
                },
                accent: {
                    cyan: '#00F0FF',
                    'cyan-dim': '#00A5B0',
                    gold: '#C9A227',
                    'gold-dim': '#B8960F',
                    orange: '#FF8C42',
                    'orange-dim': '#CC6F33',
                },
                graphite: {
                    DEFAULT: '#1A1A22',
                    light: '#2A2A32',
                },
                status: {
                    online: '#00FF88',
                    warning: '#FFB800',
                    error: '#FF4057',
                    offline: '#555566',
                },
            },
            fontFamily: {
                display: ['Rajdhani', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'glow-cyan': '0 0 15px rgba(0, 240, 255, 0.4), 0 0 40px rgba(0, 240, 255, 0.2)',
                'glow-cyan-sm': '0 0 8px rgba(0, 240, 255, 0.3)',
                'glow-gold': '0 0 15px rgba(201, 162, 39, 0.4)',
                'glow-orange': '0 0 20px rgba(255, 140, 66, 0.4), 0 0 40px rgba(255, 140, 66, 0.2)',
                'glow-green': '0 0 12px rgba(0, 255, 136, 0.4)',
                'glow-red': '0 0 12px rgba(255, 64, 87, 0.4)',
                'glass': '0 8px 32px rgba(0, 0, 0, 0.4)',
                'glass-hover': '0 12px 40px rgba(0, 0, 0, 0.5)',
                'depth': '0 20px 60px rgba(0, 0, 0, 0.6), 0 4px 12px rgba(0, 0, 0, 0.4)',
                'inner-glow': 'inset 0 0 20px rgba(255, 255, 255, 0.03)',
            },
            animation: {
                'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
                'pulse-glow-orange': 'pulseGlowOrange 2.5s ease-in-out infinite',
                'spin-slow': 'spin 8s linear infinite',
                'fade-in': 'fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                'slide-up': 'slideUp 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                'status-ring': 'statusRing 3s linear infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 15px rgba(0, 240, 255, 0.2), inset 0 0 10px rgba(0, 240, 255, 0.05)' },
                    '50%': { boxShadow: '0 0 30px rgba(0, 240, 255, 0.4), 0 0 60px rgba(0, 240, 255, 0.15), inset 0 0 20px rgba(0, 240, 255, 0.1)' },
                },
                pulseGlowOrange: {
                    '0%, 100%': { boxShadow: '0 0 15px rgba(255, 140, 66, 0.2), inset 0 0 10px rgba(255, 140, 66, 0.05)' },
                    '50%': { boxShadow: '0 0 30px rgba(255, 140, 66, 0.4), 0 0 60px rgba(255, 140, 66, 0.15), inset 0 0 20px rgba(255, 140, 66, 0.1)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                statusRing: {
                    '0%': { strokeDashoffset: '283' },
                    '100%': { strokeDashoffset: '0' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                'glass-gradient-cyan': 'linear-gradient(135deg, rgba(0,240,255,0.08) 0%, rgba(22,22,26,0.85) 100%)',
                'glass-gradient-orange': 'linear-gradient(135deg, rgba(255,140,66,0.12) 0%, rgba(26,18,14,0.85) 100%)',
            },
            backdropBlur: {
                xs: '2px',
                md: '12px',
                lg: '24px',
                xl: '32px',
            },
        },
    },
    plugins: [],
}
