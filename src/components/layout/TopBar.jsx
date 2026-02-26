import { Wifi, WifiOff, Shield, Bell } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function TopBar() {
    const wsConnected = useStore((s) => s.wsConnected);
    const activeNodes = useStore((s) => s.systemHealth.activeNodes);
    const totalNodes = useStore((s) => s.systemHealth.totalNodes);

    return (
        <header className="fixed top-0 left-[72px] right-0 h-14 bg-surface/60 backdrop-blur-xl border-b border-white/[0.03] z-40 flex items-center justify-between px-6">
            {/* Left */}
            <div className="flex items-center gap-4">
                <h1 className="text-sm font-semibold tracking-[0.15em] uppercase text-gray-300">
                    Smart<span className="text-accent-cyan text-glow-cyan">Hive</span> OS
                </h1>
                <div className="w-[1px] h-5 bg-white/[0.06]" />
                <div className="flex items-center gap-1.5">
                    <Shield size={13} className="text-accent-gold/70" />
                    <span className="text-[10px] text-accent-gold/70 uppercase tracking-wider font-medium">Local Only</span>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                {/* Node status */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-base/50 border border-white/[0.04]">
                    <div className={`w-1.5 h-1.5 rounded-full ${activeNodes === totalNodes ? 'bg-status-online shadow-glow-green' : 'bg-status-warning'}`} />
                    <span className="text-[11px] font-mono text-gray-400">
                        {activeNodes}/{totalNodes} Nodes
                    </span>
                </div>

                {/* WS status */}
                <div className="flex items-center gap-1.5">
                    {wsConnected ? (
                        <Wifi size={14} className="text-status-online" />
                    ) : (
                        <WifiOff size={14} className="text-status-error" />
                    )}
                    <span className={`text-[10px] font-mono ${wsConnected ? 'text-status-online' : 'text-status-error'}`}>
                        {wsConnected ? 'LIVE' : 'OFFLINE'}
                    </span>
                </div>

                {/* Notification */}
                <button className="relative w-9 h-9 rounded-lg bg-base/50 border border-white/[0.04] flex items-center justify-center text-gray-500 hover:text-accent-cyan hover:border-accent-cyan/20 transition-all duration-300">
                    <Bell size={16} />
                    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent-cyan shadow-glow-cyan-sm" />
                </button>
            </div>
        </header>
    );
}
