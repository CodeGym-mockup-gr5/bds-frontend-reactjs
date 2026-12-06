import { useQuery } from '@tanstack/react-query';
import { getGoiYBatDongSan } from '../../../api/nhuCauApi';
import useAuth from '../../../hooks/useAuth';
import { GOI_Y_BDS_QUERY_KEY } from '../constants/batDongSanKhachHangConstants';

export default function useGoiYBatDongSan(nhuCauId) {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const query = useQuery({
    queryKey: [GOI_Y_BDS_QUERY_KEY, userKey, String(nhuCauId)],
    queryFn: () => getGoiYBatDongSan(nhuCauId),
    enabled: Boolean(nhuCauId && userKey),
    staleTime: 1000 * 30,
    retry: (failureCount, error) => {
      const status = error?.response?.status;
      if (status && status < 500) {
        return false;
      }
      return failureCount < 1;
    },
  });

  const payload = query.data?.data;

  return {
    items: Array.isArray(payload) ? payload : [],
    isLoading: query.isPending,
    isFetching: query.isFetching,
    isError: query.isError,
    errorStatus: query.error?.response?.status ?? null,
    errorMessage: query.error?.response?.data?.message || '',
    refetch: query.refetch,
  };
}
