import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import http from 'http';

const app = express();
app.use(cors());
app.use(express.json());

/* ── Mock Data ── */
const devices = [
    { id: 'light_1', name: 'Living Room Light', type: 'light', room: 'Living Room', status: true, latency: 8, power: 12, signal: 92, battery: null, firmware: 'v2.4.1', uptime: 864000, lastActive: Date.now() },
    { id: 'ac_1', name: 'Master AC', type: 'ac', room: 'Bedroom', status: true, latency: 12, power: 1450, signal: 87, battery: null, firmware: 'v1.8.3', uptime: 432000, lastActive: Date.now() },
    { id: 'fan_1', name: 'Ceiling Fan', type: 'fan', room: 'Living Room', status: false, latency: 6, power: 0, signal: 95, battery: null, firmware: 'v2.1.0', uptime: 720000, lastActive: Date.now() },
    { id: 'lock_1', name: 'Front Door Lock', type: 'lock', room: 'Entrance', status: true, latency: 15, power: 2, signal: 78, battery: 82, firmware: 'v3.0.2', uptime: 1296000, lastActive: Date.now() },
    { id: 'cam_1', name: 'Garden Camera', type: 'camera', room: 'Garden', status: true, latency: 22, power: 8, signal: 71, battery: 64, firmware: 'v1.5.7', uptime: 604800, lastActive: Date.now() },
    { id: 'sensor_1', name: 'Temp Sensor', type: 'sensor', room: 'Kitchen', status: true, latency: 4, power: 0.5, signal: 96, battery: 91, firmware: 'v2.2.4', uptime: 2592000, lastActive: Date.now() },
    { id: 'plug_1', name: 'Smart Plug', type: 'plug', room: 'Kitchen', status: false, latency: 5, power: 0, signal: 89, battery: null, firmware: 'v1.3.0', uptime: 518400, lastActive: Date.now() },
    { id: 'speaker_1', name: 'Living Speaker', type: 'speaker', room: 'Living Room', status: true, latency: 10, power: 25, signal: 83, battery: null, firmware: 'v4.1.2', uptime: 345600, lastActive: Date.now() },
];

const systemHealth = {
    cpu: 34, memory: 58, mqttRate: 142,
    totalNodes: 8, activeNodes: 7, packetLoss: 0.3, avgLatency: 11,
};

const energy = {
    totalToday: 14.2, projectedSavings: 18.5, avgDaily: 13.1, monthlyTotal: 393,
    daily: Array.from({ length: 24 }, (_, i) => ({
        hour: `${String(i).padStart(2, '0')}:00`,
        usage: Math.max(0.2, (Math.sin(i / 4) + 1) * 1.5 + Math.random() * 0.8),
    })),
    weekly: [
        { day: 'Mon', thisWeek: 12.4, lastWeek: 14.1 },
        { day: 'Tue', thisWeek: 11.8, lastWeek: 13.5 },
        { day: 'Wed', thisWeek: 13.2, lastWeek: 12.9 },
        { day: 'Thu', thisWeek: 10.5, lastWeek: 15.0 },
        { day: 'Fri', thisWeek: 14.1, lastWeek: 13.8 },
        { day: 'Sat', thisWeek: 16.3, lastWeek: 17.2 },
        { day: 'Sun', thisWeek: 15.0, lastWeek: 16.5 },
    ],
    byDevice: [
        { name: 'AC', value: 48, color: '#00F0FF' },
        { name: 'Lights', value: 18, color: '#FFD700' },
        { name: 'Speaker', value: 8, color: '#FF6B6B' },
        { name: 'Camera', value: 12, color: '#4ECDC4' },
        { name: 'Others', value: 14, color: '#A855F7' },
    ],
};

/* ── REST API ── */
app.get('/api/devices', (req, res) => res.json(devices));
app.get('/api/system-health', (req, res) => res.json(systemHealth));
app.get('/api/energy', (req, res) => res.json(energy));

/* ── WebSocket ── */
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
    console.log('[WS] Client connected');
    ws.send(JSON.stringify({ type: 'connected', payload: { timestamp: Date.now() } }));

    const interval = setInterval(() => {
        // Random device update
        const device = devices[Math.floor(Math.random() * devices.length)];
        device.latency = Math.max(2, device.latency + Math.floor(Math.random() * 7 - 3));
        device.signal = Math.min(100, Math.max(30, device.signal + Math.floor(Math.random() * 5 - 2)));
        device.lastActive = Date.now();
        if (device.status) device.uptime += 2;

        ws.send(JSON.stringify({
            type: 'device_update',
            payload: { id: device.id, latency: device.latency, signal: device.signal, lastActive: device.lastActive, uptime: device.uptime },
        }));

        // MQTT rate
        const mqttRate = 120 + Math.floor(Math.random() * 60);
        ws.send(JSON.stringify({ type: 'mqtt_rate', payload: { rate: mqttRate } }));
    }, 2000);

    ws.on('close', () => {
        clearInterval(interval);
        console.log('[WS] Client disconnected');
    });
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`\n  🐝 SmartHive OS Backend`);
    console.log(`  ─────────────────────`);
    console.log(`  REST API:   http://localhost:${PORT}/api`);
    console.log(`  WebSocket:  ws://localhost:${PORT}/ws\n`);
});
