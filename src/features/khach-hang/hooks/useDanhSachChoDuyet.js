import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachKhachHangChoDuyet } from '../../../api/khachHangApi';
import { KHACH_HANG_PAGE_SIZE } from '../constants/khachHangConstants';

export const KHACH_HANG_CHO_DUYET_QUERY_KEY = 'khachHangChoDuyet';

export default function useDanhSachChoDuyet() {
  const [page, setPage] = useState(0);

  const queryParams = {
    page,
    size: KHACH_HANG_PAGE_SIZE,
  };

  const query = useQuery({
    queryKey: [KHACH_HANG_CHO_DUYET_QUERY_KEY, queryParams],
    queryFn: () => getDanhSachKhachHangChoDuyet(queryParams),
    placeholderData: keepPreviousData,
  });

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = pageData?.totalElements ?? 0;
  const totalPages = pageData?.totalPages ?? 0;

  return {
    page,
    setPage,
    items,
    totalElements,
    totalPages,
    pageSize: KHACH_HANG_PAGE_SIZE,
    isPending: query.isPending,
    isFetching: query.isFetching,
    isPlaceholderData: query.isPlaceholderData,
    isError: query.isError,
    refetch: query.refetch,
  };
}
