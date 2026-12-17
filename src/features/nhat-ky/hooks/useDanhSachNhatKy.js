import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachNhatKy } from '../../../api/nhatKyApi';
import {
  EMPTY_FILTER,
  MSG_KHOANG_NGAY,
  NHAT_KY_PAGE_SIZE,
  NHAT_KY_QUERY_KEY,
} from '../constants/nhatKyOptions';

function getKhoangNgayError({ tuNgay, denNgay }) {
  return tuNgay && denNgay && denNgay < tuNgay ? MSG_KHOANG_NGAY : '';
}

function toParams(filter, page) {
  return {
    hanhDong: filter.hanhDong || undefined,
    tuNgay: filter.tuNgay || undefined,
    denNgay: filter.denNgay || undefined,
    tuKhoa: filter.tuKhoa || undefined,
    page,
    size: NHAT_KY_PAGE_SIZE,
  };
}

export default function useDanhSachNhatKy() {
  const [draftFilter, setDraftFilter] = useState(EMPTY_FILTER);
  const [filter, setFilter] = useState(EMPTY_FILTER);
  const [khoangNgayError, setKhoangNgayError] = useState('');
  const [page, setPage] = useState(0);

  const query = useQuery({
    queryKey: [NHAT_KY_QUERY_KEY, filter, page],
    queryFn: () => getDanhSachNhatKy(toParams(filter, page)),
    placeholderData: keepPreviousData,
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
