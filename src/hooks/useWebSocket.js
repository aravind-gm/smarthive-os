import { useEffect, useRef, useCallback } from 'react';

export function useWebSocket(url, onMessage) {
    const wsRef = useRef(null);
    const reconnectTimer = useRef(null);

    const connect = useCallback(() => {
        try {
            const ws = new WebSocket(url);
            wsRef.current = ws;

            ws.onopen = () => {
                console.log('[WS] Connected to SmartHive backend');
            };

            ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    onMessage?.(data);
                } catch (err) {
                    console.warn('[WS] Parse error', err);
                }
            };

            ws.onclose = () => {
                console.log('[WS] Disconnected, retrying in 3s...');
                reconnectTimer.current = setTimeout(connect, 3000);
            };

            ws.onerror = () => {
                ws.close();
            };
        } catch {
            reconnectTimer.current = setTimeout(connect, 3000);
        }
    }, [url, onMessage]);

    useEffect(() => {
        connect();
        return () => {
            clearTimeout(reconnectTimer.current);
            wsRef.current?.close();
        };
    }, [connect]);

    return wsRef;
}
