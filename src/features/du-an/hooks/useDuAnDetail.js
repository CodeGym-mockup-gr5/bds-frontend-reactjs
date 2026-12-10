import { useQuery } from '@tanstack/react-query';
import { getDuAnById } from '../../../api/duAnApi';

const ID_PATTERN = /^\d+$/;
const NOT_FOUND_STATUSES = [400, 404];
const MAX_RETRIES = 2;

function isNotFoundError(error) {
  return NOT_FOUND_STATUSES.includes(error?.response?.status);
}

export default function useDuAnDetail(id) {
  const isValidId = ID_PATTERN.test(id || '');

  const query = useQuery({
    queryKey: ['duAn', 'detail', id],
    queryFn: () => getDuAnById(id),
    enabled: isValidId,
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < MAX_RETRIES,
  });

  return {
    duAn: query.data?.data || null,
    isLoading: isValidId && query.isLoading,
    isNotFound: !isValidId || isNotFoundError(query.error),
    isError: query.isError && !isNotFoundError(query.error),
    refetch: query.refetch,
  };
}
