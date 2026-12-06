import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachGiaoDich } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import {
  EMPTY_FILTER,
  GIAO_DICH_PAGE_SIZE,
  GIAO_DICH_QUERY_KEY,
  MSG_KHOANG_NGAY,
} from '../constants/giaoDichOptions';

// Dates come from <input type="date"> as yyyy-MM-dd, so comparing the strings compares the dates.
function getKhoangNgayError({ tuNgay, denNgay }) {
  return tuNgay && denNgay && denNgay < tuNgay ? MSG_KHOANG_NGAY : '';
}

function toParams(filter, page) {
  return {
    tuKhoa: filter.tuKhoa || undefined,
    tinhTrang: filter.tinhTrang || undefined,
    tuNgay: filter.tuNgay || undefined,
    denNgay: filter.denNgay || undefined,
    page,
    size: GIAO_DICH_PAGE_SIZE,
  };
}

export default function useDanhSachGiaoDich() {
  const { user } = useAuth();
  const [draftFilter, setDraftFilter] = useState(EMPTY_FILTER);
  const [filter, setFilter] = useState(EMPTY_FILTER);
  const [khoangNgayError, setKhoangNgayError] = useState('');
  const [page, setPage] = useState(0);

  const query = useQuery({
    queryKey: [GIAO_DICH_QUERY_KEY, user?.id, filter, page],
    queryFn: () => getDanhSachGiaoDich(toParams(filter, page)),
    placeholderData: keepPreviousData,
    enabled: Boolean(user?.id),
  });

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = Number(pageData?.totalElements) || 0;
  const totalPages = Number(pageData?.totalPages) || 0;
  const hasFilter = Object.values(filter).some(Boolean);

  useEffect(() => {
    if (!query.isPlaceholderData && totalPages > 0 && page >= totalPages) {
      setPage(totalPages - 1);
    }
  }, [totalPages, page, query.isPlaceholderData]);

  const changeFilter = (name, value) => {
    const next = { ...draftFilter, [name]: value };
    setDraftFilter(next);
    if (khoangNgayError) {
      setKhoangNgayError(getKhoangNgayError(next));
    }
  };

  const search = () => {
    const error = getKhoangNgayError(draftFilter);
    setKhoangNgayError(error);
    if (error) {
      return false;
    }
    setFilter({ ...draftFilter, tuKhoa: draftFilter.tuKhoa.trim() });
    setPage(0);
    return true;
  };

  const resetFilter = () => {
    setDraftFilter(EMPTY_FILTER);
    setFilter(EMPTY_FILTER);
    setKhoangNgayError('');
    setPage(0);
  };

  return {
    draftFilter,
    changeFilter,
    khoangNgayError,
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
