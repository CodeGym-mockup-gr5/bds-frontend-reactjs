import { useQuery } from '@tanstack/react-query';
import { getChiTietKhachHang } from '../../../api/khachHangApi';

export const KHACH_HANG_DETAIL_QUERY_KEY = 'khachHangDetail';

export default function useChiTietKhachHang(id) {
  const query = useQuery({
    queryKey: [KHACH_HANG_DETAIL_QUERY_KEY, String(id)],
    queryFn: () => getChiTietKhachHang(id),
    enabled: Boolean(id),
    retry: false,
  });

  return {
    khachHang: query.data?.data || null,
    isPending: query.isPending,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
