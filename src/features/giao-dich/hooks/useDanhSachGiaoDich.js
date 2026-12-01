import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachGiaoDich } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import { GIAO_DICH_PAGE_SIZE, GIAO_DICH_QUERY_KEY } from '../constants/giaoDichOptions';

export default function useDanhSachGiaoDich() {
  const { user } = useAuth();
  const [draftTuKhoa, setDraftTuKhoa] = useState('');
  const [tuKhoa, setTuKhoa] = useState('');
  const [page, setPage] = useState(0);

  const query = useQuery({
    queryKey: [GIAO_DICH_QUERY_KEY, user?.id, tuKhoa, page],
    queryFn: () =>
      getDanhSachGiaoDich({
        tuKhoa: tuKhoa || undefined,
        page,
        size: GIAO_DICH_PAGE_SIZE,
      }),
    placeholderData: keepPreviousData,
    enabled: Boolean(user?.id),
  });

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = Number(pageData?.totalElements) || 0;
  const totalPages = Number(pageData?.totalPages) || 0;

  useEffect(() => {
    if (!query.isPlaceholderData && totalPages > 0 && page >= totalPages) {
      setPage(totalPages - 1);
    }
  }, [totalPages, page, query.isPlaceholderData]);

  const search = (e) => {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }
    setTuKhoa(draftTuKhoa.trim());
    setPage(0);
  };

  const clearSearch = () => {
    setDraftTuKhoa('');
    setTuKhoa('');
    setPage(0);
  };

  return {
    draftTuKhoa,
    setDraftTuKhoa,
    tuKhoa,
    search,
    clearSearch,
    page,
    setPage,
    items,
    totalElements,
    totalPages,
    isPending: query.isPending,
    isFetching: query.isFetching,
    isPlaceholderData: query.isPlaceholderData,
    isError: query.isError,
    refetch: query.refetch,
  };
}
