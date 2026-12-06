import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachBieuMau } from '../../../api/bieuMauApi';
import { BIEU_MAU_PAGE_SIZE, BIEU_MAU_QUERY_KEY } from '../constants/bieuMauOptions';

export default function useDanhSachBieuMau() {
  const [page, setPage] = useState(0);

  const query = useQuery({
    queryKey: [BIEU_MAU_QUERY_KEY, 'list', page],
    queryFn: () => getDanhSachBieuMau({ page, size: BIEU_MAU_PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = Number(pageData?.totalElements) || 0;
  const totalPages = Number(pageData?.totalPages) || 0;
  const { isPlaceholderData } = query;

  useEffect(() => {
    if (!isPlaceholderData && totalPages > 0 && page >= totalPages) {
      setPage(totalPages - 1);
    }
  }, [isPlaceholderData, totalPages, page]);

  return {
    page,
    setPage,
    items,
    totalElements,
    totalPages,
    isPending: query.isPending,
    isError: query.isError,
    isUpdating: query.isFetching && isPlaceholderData,
    refetch: query.refetch,
  };
}
