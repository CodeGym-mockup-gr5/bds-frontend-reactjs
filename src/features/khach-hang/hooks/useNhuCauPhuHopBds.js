import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getNhuCauPhuHopTheoBatDongSan } from '../../../api/batDongSanApi';
import useAuth from '../../../hooks/useAuth';
import {
  DEFAULT_PAGE_SIZE,
  NHU_CAU_PHU_HOP_BDS_QUERY_KEY,
} from '../constants/batDongSanKhachHangConstants';

const DEFAULT_SORT = 'diemPhuHop,desc';

export default function useNhuCauPhuHopBds(batDongSanId) {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [sort, setSort] = useState(DEFAULT_SORT);

  const queryParams = {
    page,
    size: pageSize,
    sort,
  };

  const query = useQuery({
    queryKey: [NHU_CAU_PHU_HOP_BDS_QUERY_KEY, userKey, String(batDongSanId), queryParams],
    queryFn: () => getNhuCauPhuHopTheoBatDongSan(batDongSanId, queryParams),
    enabled: Boolean(batDongSanId && userKey),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
    retry: (failureCount, error) => {
      const status = error?.response?.status;
      if (status && status < 500) {
        return false;
      }
      return failureCount < 1;
    },
  });

  const handlePageSizeChange = (nextSize) => {
    setPageSize(Number(nextSize));
    setPage(0);
  };

  const handleSortChange = (nextSort) => {
    setSort(nextSort);
    setPage(0);
  };

  const payload = query.data?.data;
  const batDongSan = payload?.batDongSan || null;
  const pageData = payload?.danhSachNhuCau;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = pageData?.totalElements ?? 0;
  const totalPages = pageData?.totalPages ?? 0;
  const displayedPage = pageData?.page ?? page;

  const errorStatus = query.error?.response?.status ?? null;
  const errorMessage = query.error?.response?.data?.message || '';
  const isInitialLoading = query.isPending || (query.isFetching && !payload);
  const isTableLoading = isInitialLoading || (query.isFetching && query.isPlaceholderData);

  return {
    batDongSan,
    items,
    page: displayedPage,
    setPage,
    pageSize,
    sort,
    handlePageSizeChange,
    handleSortChange,
    totalElements,
    totalPages,
    isInitialLoading,
    isTableLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    errorStatus,
    errorMessage,
    refetch: query.refetch,
  };
}
