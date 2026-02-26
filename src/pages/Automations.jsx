import { useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    ReactFlow, Background, Controls, useNodesState, useEdgesState,
    Handle, Position, MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Play, Clock, Activity, Zap, Thermometer, Bell } from 'lucide-react';
import ToggleSwitch from '../components/shared/ToggleSwitch';
import { useStore } from '../store/useStore';

/* ── Custom Nodes (Cyberpunk Circuitry Style) ── */

const nodeStyle = {
    background: 'rgba(14,14,17,0.85)',
    backdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '16px',
    padding: '16px',
    width: 260,
    boxShadow: '0 8px 32px rgba(0,0,0,0.5), inset 0 0 20px rgba(255,255,255,0.02)'
};

function TriggerNode({ data }) {
    const Icon = data.icon || Activity;
    return (
        <div style={nodeStyle} className="group hover:border-accent-cyan/40 transition-colors duration-300 shadow-glow-cyan-sm">
            <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 flex items-center justify-center border border-accent-cyan/20">
                    <Icon size={14} className="text-accent-cyan" />
                </div>
                <span className="text-[10px] font-bold text-accent-cyan tracking-[0.2em] uppercase">TRIGGER</span>
            </div>
            <div className="text-sm font-semibold text-white">{data.label}</div>
            <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">{data.description}</div>
            <Handle type="source" position={Position.Right}
                style={{ background: '#00F0FF', width: 10, height: 10, border: '2px solid #0E0E11', right: -6 }} />
        </div>
    );
}

function ActionNode({ data }) {
    const isGold = data.actionType === 'scene';
    const color = isGold ? '#C9A227' : '#FF8C42';

    return (
        <div style={{ ...nodeStyle, boxShadow: `0 8px 32px rgba(0,0,0,0.5), inset 0 0 20px ${color}10` }} className="group hover:border-white/20 transition-colors duration-300">
            <Handle type="target" position={Position.Left}
                style={{ background: color, width: 10, height: 10, border: '2px solid #0E0E11', left: -6 }} />
            <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                    <Zap size={14} style={{ color }} />
                </div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color }}>ACTION</span>
            </div>
            <div className="text-sm font-semibold text-white">{data.label}</div>
            <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">{data.description}</div>
        </div>
    );
}

function ConditionNode({ data }) {
    return (
        <div className="px-6 py-3 rounded-xl bg-surface/90 backdrop-blur-md border border-white/10 shadow-glass flex items-center justify-center">
            <Handle type="target" position={Position.Left} style={{ background: '#555', border: 'none' }} />
            <span className="text-[10px] font-mono font-bold text-white tracking-widest">{data.label}</span>
            <Handle type="source" position={Position.Right} style={{ background: '#555', border: 'none' }} />
        </div>
    );
}

const nodeTypes = { trigger: TriggerNode, action: ActionNode, condition: ConditionNode };

/* ── Initial flow data ── */
const initialNodes = [
    { id: 't1', type: 'trigger', position: { x: 50, y: 100 }, data: { label: 'Motion Detected', description: 'Entrance sensor', icon: Activity } },
    { id: 'c1', type: 'condition', position: { x: 380, y: 132 }, data: { label: 'AND DARK' } },
    { id: 'a1', type: 'action', position: { x: 580, y: 100 }, data: { label: 'Send Alert', description: 'Push notification', actionType: 'notify' } },

    { id: 't2', type: 'trigger', position: { x: 50, y: 300 }, data: { label: 'Time: 10 PM', description: 'Every day', icon: Clock } },
    { id: 'c2', type: 'condition', position: { x: 380, y: 332 }, data: { label: 'IF TRUE' } },
    { id: 'a2', type: 'action', position: { x: 580, y: 300 }, data: { label: 'Night Scene', description: 'Activate night mode', actionType: 'scene' } },
];

const edgeStyling = (color) => ({
    animated: true,
    style: { stroke: color, strokeWidth: 2, filter: `drop-shadow(0 0 6px ${color}80)` },
    markerEnd: { type: MarkerType.ArrowClosed, color: color }
});

const initialEdges = [
    { id: 'e1', source: 't1', target: 'c1', ...edgeStyling('#00F0FF') },
    { id: 'e2', source: 'c1', target: 'a1', ...edgeStyling('#FF8C42') },
    { id: 'e3', source: 't2', target: 'c2', ...edgeStyling('#00F0FF') },
    { id: 'e4', source: 'c2', target: 'a2', ...edgeStyling('#C9A227') },
];

/* ── Automation Rule Card ── */
function RuleCard({ rule }) {
    const toggle = useStore((s) => s.toggleAutomation);
    return (
        <motion.div
            whileHover={{ y: -2 }}
            className={`glass-panel p-5 flex items-center justify-between transition-all duration-400 ${rule.enabled ? 'border-accent-cyan/30 shadow-glow-cyan-sm' : ''}`}
            style={{ background: rule.enabled ? 'rgba(0,240,255,0.05)' : 'rgba(26,26,34,0.5)' }}
        >
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors ${rule.enabled ? 'bg-accent-cyan/10 border-accent-cyan/30 text-accent-cyan shadow-glow-cyan' : 'bg-white/5 border-white/10 text-gray-500'}`}>
                    <Play size={20} className={rule.enabled ? 'fill-accent-cyan' : ''} />
                </div>
                <div>
                    <h4 className={`text-sm font-semibold mb-1 ${rule.enabled ? 'text-white' : 'text-gray-400'}`}>{rule.name}</h4>
                    <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                        <span className={rule.enabled ? 'text-accent-cyan' : ''}>{rule.trigger?.label || 'Trigger'}</span>
                        <span>→</span>
                        <span className={rule.enabled ? 'text-accent-gold' : ''}>{rule.action?.label || 'Action'}</span>
                    </div>
                </div>
            </div>
            <ToggleSwitch isOn={rule.enabled} onToggle={() => toggle(rule.id)} size="lg" />
        </motion.div>
    );
}

export default function Automations() {
    const automations = useStore((s) => s.automations);
    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, , onEdgesChange] = useEdgesState(initialEdges);

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)]">

            {/* ── Header ── */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-baseline gap-3">
                    <Zap size={20} className="text-accent-cyan shadow-glow-cyan" />
                    <h1 className="text-2xl font-light font-display text-white tracking-widest uppercase">Logic <span className="font-bold text-accent-cyan">Engine</span></h1>
                </div>
                <button className="px-6 py-2.5 rounded-xl bg-accent-cyan flex items-center gap-2 text-[11px] font-bold text-base uppercase tracking-wider hover:bg-white transition-colors duration-300 shadow-glow-cyan">
                    + Add Rule
                </button>
            </div>

            {/* ── React Flow Builder Area ── */}
            <div className="flex-1 rounded-3xl overflow-hidden glass-panel-deep relative border border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.03)_0%,transparent_100%)] pointer-events-none" />
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={nodeTypes}
                    fitView
                    className="dark-theme"
                >
                    <Background color="#ffffff" gap={24} size={1} opacity={0.05} />
                    <Controls className="!bg-surface !border-white/10 !rounded-xl overflow-hidden shadow-glass" showInteractive={false} />
                </ReactFlow>
            </div>

            {/* ── Active Rules List ── */}
            <div className="mt-8">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-[1px] bg-accent-cyan/30" />
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold flex-1">Active Rules</span>
                    <span className="text-[10px] font-mono text-accent-cyan">{automations.filter(a => a.enabled).length} RUNNING</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {automations.map(rule => <RuleCard key={rule.id} rule={rule} />)}
                </div>
            </div>

        </div>
    );
}
