import { useQuery } from '@tanstack/react-query';
import { getDanhSachHoiThoai } from '../../../api/hoiThoaiApi';
import useAuth from '../../../hooks/useAuth';
import { HOI_THOAI_QUERY_KEY } from '../utils/tinNhanCache';

const PAGE_SIZE = 50;

export default function useDanhSachHoiThoai() {
  const { user } = useAuth();
  const query = useQuery({
    queryKey: [HOI_THOAI_QUERY_KEY, 'list', user?.id ?? null],
    queryFn: () => getDanhSachHoiThoai({ page: 0, size: PAGE_SIZE }),
    enabled: Boolean(user?.id),
  });
  const content = query.data?.data?.content;

  return {
    items: Array.isArray(content) ? content : [],
    isLoading: query.isPending,
    isError: query.isError,
    refetch: query.refetch,
  };
}
