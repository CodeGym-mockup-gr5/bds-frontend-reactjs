let connected = false;
const listeners = new Set();

export function getThongBaoRealtimeConnected() {
  return connected;
}

export function setThongBaoRealtimeConnected(value) {
  const next = Boolean(value);
  if (next === connected) {
    return;
  }
  connected = next;
  listeners.forEach((listener) => listener());
}

export function subscribeThongBaoRealtime(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
