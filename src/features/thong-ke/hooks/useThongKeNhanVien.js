import { keepPreviousData, useQuery } from '@tanstack/react-query';
import useAuth from '../../../hooks/useAuth';
import { nhanVienQuery } from './thongKeQueries';

export default function useThongKeNhanVien(nam, thang) {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const query = useQuery({
    ...nhanVienQuery(userKey, nam, thang),
    enabled: Boolean(userKey),
    placeholderData: keepPreviousData,
  });

  return {
    items: Array.isArray(query.data?.items) ? query.data.items : [],
    isLoading: query.isPending,
    isFetching: query.isFetching,
    isError: query.isError && !query.data,
    refetch: query.refetch,
  };
}
