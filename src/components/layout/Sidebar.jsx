import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Workflow, Activity, Cpu, BarChart3, Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Control Room' },
    { to: '/automations', icon: Workflow, label: 'Automations' },
    { to: '/health', icon: Activity, label: 'System Health' },
    { to: '/diagnostics', icon: Cpu, label: 'Diagnostics' },
    { to: '/energy', icon: BarChart3, label: 'Energy' },
];

export default function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 bottom-0 w-[72px] bg-surface/80 backdrop-blur-xl border-r border-white/[0.04] z-50 flex flex-col items-center py-5 gap-2">
            {/* Logo */}
            <div className="mb-6 flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-gold/10 border border-accent-cyan/20 flex items-center justify-center shadow-glow-cyan-sm">
                    <Hexagon size={22} className="text-accent-cyan" />
                </div>
                <span className="text-[8px] text-accent-cyan/60 uppercase tracking-[0.2em] font-semibold">Hive</span>
            </div>

            {/* Nav */}
            <nav className="flex flex-col items-center gap-1 flex-1">
                {navItems.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => 'group relative'}
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute inset-0 rounded-xl bg-accent-cyan/[0.08] border border-accent-cyan/15"
                                        style={{ boxShadow: '0 0 15px rgba(0,240,255,0.08)' }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <div className={`relative w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors duration-300 ${isActive ? 'text-accent-cyan' : 'text-gray-500 hover:text-gray-300'}`}>
                                    <Icon size={20} />
                                    <span className="text-[8px] uppercase tracking-wider font-medium">{label.split(' ')[0]}</span>
                                </div>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom */}
            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent mb-3" />
            <div className="text-[8px] text-gray-600 uppercase tracking-widest">v1.0</div>
        </aside>
    );
}
