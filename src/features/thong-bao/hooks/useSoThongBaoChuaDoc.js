import { useQuery } from '@tanstack/react-query';
import { getSoThongBaoChuaDoc } from '../../../api/thongBaoApi';
import useAuth from '../../../hooks/useAuth';
import { THONG_BAO_QUERY_KEY } from '../constants/thongBaoOptions';
import useThongBaoRealtimeConnected from './useThongBaoRealtimeConnected';

const POLLING_INTERVAL_MS = 30000;

export default function useSoThongBaoChuaDoc() {
  const { isLoggedIn, user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const isRealtimeConnected = useThongBaoRealtimeConnected();

  const query = useQuery({
    queryKey: [THONG_BAO_QUERY_KEY, 'chua-doc', userKey],
    queryFn: getSoThongBaoChuaDoc,
    enabled: Boolean(isLoggedIn && userKey),
    refetchOnWindowFocus: true,
    refetchInterval: isRealtimeConnected ? false : POLLING_INTERVAL_MS,
    staleTime: 30000,
  });

  const soChuaDoc = isLoggedIn ? Number(query.data?.data?.soChuaDoc) || 0 : 0;

  return {
    soChuaDoc,
    isPending: query.isPending,
    isError: query.isError,
    refetch: query.refetch,
  };
}
