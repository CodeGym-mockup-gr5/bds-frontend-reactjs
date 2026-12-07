import { useQuery } from '@tanstack/react-query';
import { getDanhSachChucVu } from '../../../api/chucVuApi';
import { CHUC_VU_QUERY_KEY } from '../constants/chucVuOptions';

export default function useDanhSachChucVu() {
  const query = useQuery({
    queryKey: [CHUC_VU_QUERY_KEY],
    queryFn: getDanhSachChucVu,
  });

  const data = query.data?.data;

  return {
    items: Array.isArray(data) ? data : [],
    isPending: query.isPending,
    isError: query.isError,
    isFetching: query.isFetching,
    refetch: query.refetch,
  };
}
