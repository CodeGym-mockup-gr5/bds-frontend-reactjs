import { useSyncExternalStore } from 'react';
import {
  getThongBaoRealtimeConnected,
  subscribeThongBaoRealtime,
} from '../realtime/thongBaoRealtimeStatus';

export default function useThongBaoRealtimeConnected() {
  return useSyncExternalStore(
    subscribeThongBaoRealtime,
    getThongBaoRealtimeConnected,
    getThongBaoRealtimeConnected,
  );
}
