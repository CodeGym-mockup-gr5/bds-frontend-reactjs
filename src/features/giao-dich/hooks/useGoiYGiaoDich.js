import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getGoiYGiaoDich } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import {
  DIEM_TOI_THIEU,
  EMPTY_GOI_Y_FILTER,
  GOI_Y_PAGE_SIZE,
  GOI_Y_QUERY_KEY,
} from '../constants/giaoDichOptions';

function toParams(filter, page) {
  return {
    loaiBds: filter.loaiBds || undefined,
    viTri: filter.viTri || undefined,
    diemToiThieu: Number(filter.diemToiThieu) || DIEM_TOI_THIEU,
    page,
    size: GOI_Y_PAGE_SIZE,
  };
}

/** SRS 5.8.5: approved demands paired with properties for sale, highest score first. */
export default function useGoiYGiaoDich() {
  const { user } = useAuth();
  const [draftFilter, setDraftFilter] = useState(EMPTY_GOI_Y_FILTER);
  const [filter, setFilter] = useState(EMPTY_GOI_Y_FILTER);
  const [page, setPage] = useState(0);

  const query = useQuery({
    queryKey: [GOI_Y_QUERY_KEY, user?.id, filter, page],
    queryFn: () => getGoiYGiaoDich(toParams(filter, page)),
    placeholderData: keepPreviousData,
    enabled: Boolean(user?.id),
  });

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = Number(pageData?.totalElements) || 0;
  const totalPages = Number(pageData?.totalPages) || 0;
  const hasFilter =
    Boolean(filter.loaiBds || filter.viTri) || filter.diemToiThieu !== String(DIEM_TOI_THIEU);

  // Creating a transaction removes its pair, so the last page can become empty.
  useEffect(() => {
    if (!query.isPlaceholderData && totalPages > 0 && page >= totalPages) {
      setPage(totalPages - 1);
    }
  }, [totalPages, page, query.isPlaceholderData]);

  const changeFilter = (name, value) => {
    setDraftFilter((current) => ({ ...current, [name]: value }));
  };

  const search = () => {
    setFilter(draftFilter);
    setPage(0);
  };

  const resetFilter = () => {
    setDraftFilter(EMPTY_GOI_Y_FILTER);
    setFilter(EMPTY_GOI_Y_FILTER);
    setPage(0);
  };

  return {
    draftFilter,
    changeFilter,
    hasFilter,
    search,
    resetFilter,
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
