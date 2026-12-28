// utils/pcControl.js
// Same press duration as "Tắt PC" on the pc-control panel; a longer press forces the PC off.
const SHUTDOWN_PRESS_MS = 1000;

function isPcControlEnabled() {
    return Boolean(process.env.PC_CONTROL_URL && process.env.PC_CONTROL_PASSWORD);
}

async function shutdownPc() {
    const base = process.env.PC_CONTROL_URL.replace(/\/+$/, '');
    const res = await fetch(`${base}/api/press`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.PC_CONTROL_PASSWORD}`,
        },
        body: JSON.stringify({ ms: SHUTDOWN_PRESS_MS }),
        signal: AbortSignal.timeout(20_000),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || `HTTP ${res.status}`);
}

module.exports = { isPcControlEnabled, shutdownPc };
