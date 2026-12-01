import { useQuery } from '@tanstack/react-query';
import { getGiaoDichById } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import { GIAO_DICH_QUERY_KEY } from '../constants/giaoDichOptions';

const HTTP_NOT_FOUND = 404;

export default function useChiTietGiaoDich(id) {
  const { user } = useAuth();

  const query = useQuery({
    queryKey: [GIAO_DICH_QUERY_KEY, 'detail', user?.id, id],
    queryFn: () => getGiaoDichById(id),
    enabled: Boolean(user?.id && id),
    retry: (failureCount, error) => error?.response?.status !== HTTP_NOT_FOUND && failureCount < 2,
  });

  return {
    giaoDich: query.data?.data ?? null,
    isPending: query.isPending,
    isNotFound: query.error?.response?.status === HTTP_NOT_FOUND,
    isError: query.isError,
    refetch: query.refetch,
  };
}
