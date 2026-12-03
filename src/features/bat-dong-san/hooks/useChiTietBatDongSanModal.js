import { useQuery } from '@tanstack/react-query';
import { getChiTietBatDongSan } from '../../../api/batDongSanApi';
import useAuth from '../../../hooks/useAuth';
import { QUAN_LY_BDS_QUERY_KEY } from '../constants/quanLyBatDongSan';

const NO_RETRY_STATUSES = [400, 403, 404];
const MAX_RETRIES = 1;

function shouldRetry(failureCount, error) {
  const status = error?.response?.status;
  if (NO_RETRY_STATUSES.includes(status)) {
    return false;
  }
  return failureCount < MAX_RETRIES;
}

export default function useChiTietBatDongSanModal(selectedId) {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const hasId = Boolean(selectedId);

  const query = useQuery({
    queryKey: [QUAN_LY_BDS_QUERY_KEY, 'detail', selectedId, userKey],
    queryFn: () => getChiTietBatDongSan(selectedId),
    enabled: hasId && Boolean(userKey),
    retry: shouldRetry,
  });

  return {
    batDongSan: query.data?.data || null,
    isLoading: hasId && query.isPending,
    isError: hasId && query.isError,
    isNotFound: query.error?.response?.status === 404,
    errorMessage: query.error?.response?.data?.message || '',
    refetch: query.refetch,
  };
}
