import { useQuery } from '@tanstack/react-query';
import { getDuAnNoiBat } from '../../../api/duAnApi';

export default function useDuAnNoiBat() {
  const query = useQuery({
    queryKey: ['duAn', 'noiBat'],
    queryFn: () => getDuAnNoiBat(),
    retry: 1,
  });

  return {
    items: Array.isArray(query.data?.data) ? query.data.data : [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}
