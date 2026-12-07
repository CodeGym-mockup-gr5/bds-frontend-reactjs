import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { THONG_BAO_MOI, createThongBaoSocketClient } from '../../../api/thongBaoSocket';
import { ACCOUNT_INVALID_EVENT } from '../../../utils/auth';
import { THONG_BAO_QUERY_KEY } from '../constants/thongBaoOptions';
import { setThongBaoRealtimeConnected } from '../realtime/thongBaoRealtimeStatus';

const NEW_THONG_BAO_SCOPES = ['chua-doc', 'dropdown', 'cua-toi', 'moi-nhat'];

export default function useThongBaoRealtime({ token, isLoggedIn }) {
  const queryClient = useQueryClient();

  useEffect(() => {
    setThongBaoRealtimeConnected(false);
    if (!isLoggedIn || !token) {
      return undefined;
    }

    let client = null;
    let hasConnected = false;
    let stopped = false;

    function stop() {
      if (stopped) {
        return;
      }
      stopped = true;
      setThongBaoRealtimeConnected(false);
      client?.deactivate();
    }

    function handleConnect() {
      if (stopped) {
        return;
      }
      if (hasConnected) {
        queryClient.invalidateQueries({ queryKey: [THONG_BAO_QUERY_KEY, 'chua-doc'] });
      }
      hasConnected = true;
      setThongBaoRealtimeConnected(true);
    }

    function handleMessage(payload) {
      if (payload?.loai !== THONG_BAO_MOI) {
        return;
      }
      NEW_THONG_BAO_SCOPES.forEach((scope) => {
        queryClient.invalidateQueries({ queryKey: [THONG_BAO_QUERY_KEY, scope] });
      });
    }

    client = createThongBaoSocketClient({
      token,
      onConnect: handleConnect,
      onDisconnect: () => setThongBaoRealtimeConnected(false),
      onAuthError: stop,
      onMessage: handleMessage,
    });
    if (!client) {
      return undefined;
    }

    window.addEventListener(ACCOUNT_INVALID_EVENT, stop);
    client.activate();

    return () => {
      window.removeEventListener(ACCOUNT_INVALID_EVENT, stop);
      stop();
    };
  }, [token, isLoggedIn, queryClient]);
}
