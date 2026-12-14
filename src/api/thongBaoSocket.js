import { Client } from '@stomp/stompjs';

export const THONG_BAO_SOCKET_DESTINATION = '/user/queue/thong-bao';
export const THONG_BAO_MOI = 'THONG_BAO_MOI';
export const TIN_NHAN_SOCKET_DESTINATION = '/user/queue/tin-nhan';
export const TIN_NHAN_MOI = 'TIN_NHAN_MOI';

const RECONNECT_DELAY_MS = 5000;

export function getThongBaoSocketUrl() {
  try {
    const url = new URL(new URL(import.meta.env.VITE_API_BASE_URL, window.location.origin).origin);
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
    url.pathname = '/ws';
    return url.toString();
  } catch {
    return null;
  }
}

function parsePayload(body) {
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
}

export function createThongBaoSocketClient({
  token,
  onConnect,
  onDisconnect,
  onAuthError,
  onMessage,
  onTinNhan,
}) {
  const brokerURL = getThongBaoSocketUrl();
  if (!brokerURL || !token) {
    return null;
  }

  const client = new Client({
    brokerURL,
    connectHeaders: { Authorization: `Bearer ${token}` },
    reconnectDelay: RECONNECT_DELAY_MS,
    debug: () => {},
  });

  client.onConnect = () => {
    client.subscribe(THONG_BAO_SOCKET_DESTINATION, (message) => {
      const payload = parsePayload(message.body);
      if (payload) {
        onMessage(payload);
      }
    });
    client.subscribe(TIN_NHAN_SOCKET_DESTINATION, (message) => {
      const payload = parsePayload(message.body);
      if (payload) {
        onTinNhan(payload);
      }
    });
    onConnect();
  };
  client.onStompError = () => {
    onAuthError();
  };
  client.onWebSocketClose = () => {
    onDisconnect();
  };
  client.onWebSocketError = () => {
    onDisconnect();
  };

  return client;
}
