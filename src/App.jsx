import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useCallback } from 'react';
import Layout from './components/layout/Layout';
import HomeHero from './pages/Home';
import Dashboard from './pages/Dashboard';
import LightingMobile from './pages/LightingMobile';
import Automations from './pages/Automations';
import SystemHealth from './pages/SystemHealth';
import Diagnostics from './pages/Diagnostics';
import Energy from './pages/Energy';
import { useWebSocket } from './hooks/useWebSocket';
import { useStore } from './store/useStore';

function AppInner() {
    const updateDevice = useStore((s) => s.updateDevice);
    const pushMqttRate = useStore((s) => s.pushMqttRate);
    const setWsConnected = useStore((s) => s.setWsConnected);

    const handleWsMessage = useCallback((data) => {
        if (data.type === 'device_update' && data.payload) {
            updateDevice(data.payload.id, data.payload);
        }
        if (data.type === 'mqtt_rate' && data.payload) {
            pushMqttRate(data.payload.rate);
        }
        if (data.type === 'connected') {
            setWsConnected(true);
        }
    }, [updateDevice, pushMqttRate, setWsConnected]);

    useWebSocket(`ws://${window.location.hostname}:3001/ws`, handleWsMessage);

    return (
        <Routes>
            <Route path="/" element={<HomeHero />} />
            <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/lighting" element={<LightingMobile />} />
                <Route path="/automations" element={<Automations />} />
                <Route path="/health" element={<SystemHealth />} />
                <Route path="/diagnostics" element={<Diagnostics />} />
                <Route path="/energy" element={<Energy />} />
            </Route>
        </Routes>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AppInner />
        </BrowserRouter>
    );
}
