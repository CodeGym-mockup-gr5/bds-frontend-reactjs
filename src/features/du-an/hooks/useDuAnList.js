import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDuAnList } from '../../../api/duAnApi';

const BAD_REQUEST = 400;

export default function useDuAnList(params) {
  const query = useQuery({
    queryKey: ['duAn', 'list', params],
    queryFn: () => getDuAnList(params),
    placeholderData: keepPreviousData,
    retry: 1,
  });

  const pageData = query.data?.data;
  const errorStatus = query.error?.response?.status;
  const errorMessage =
    errorStatus === BAD_REQUEST ? query.error?.response?.data?.message || '' : '';

  return {
    items: pageData?.content || [],
    totalElements: pageData?.totalElements || 0,
    totalPages: pageData?.totalPages || 0,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isPlaceholderData: query.isPlaceholderData,
    isError: query.isError,
    errorMessage,
    refetch: query.refetch,
  };
}
