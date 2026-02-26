import { create } from 'zustand';
import { mockDevices, mockSystemHealth, mockEnergy, mockAutomations } from '../data/mockData';

export const useStore = create((set, get) => ({
    // Devices
    devices: mockDevices,
    setDevices: (devices) => set({ devices }),
    toggleDevice: (id) =>
        set((state) => ({
            devices: state.devices.map((d) =>
                d.id === id ? { ...d, status: !d.status, power: !d.status ? d.power || 10 : 0, lastActive: Date.now() } : d
            ),
        })),
    updateDevice: (id, updates) =>
        set((state) => ({
            devices: state.devices.map((d) => (d.id === id ? { ...d, ...updates } : d)),
        })),

    // System Health
    systemHealth: mockSystemHealth,
    setSystemHealth: (systemHealth) => set({ systemHealth }),
    pushMqttRate: (rate) =>
        set((state) => ({
            systemHealth: {
                ...state.systemHealth,
                mqttRate: rate,
                mqttHistory: [...state.systemHealth.mqttHistory.slice(1), { time: '0s', rate }],
            },
        })),

    // Energy
    energy: mockEnergy,
    setEnergy: (energy) => set({ energy }),

    // Automations
    automations: mockAutomations,
    toggleAutomation: (id) =>
        set((state) => ({
            automations: state.automations.map((a) =>
                a.id === id ? { ...a, enabled: !a.enabled } : a
            ),
        })),

    // WebSocket status
    wsConnected: false,
    setWsConnected: (wsConnected) => set({ wsConnected }),
}));
