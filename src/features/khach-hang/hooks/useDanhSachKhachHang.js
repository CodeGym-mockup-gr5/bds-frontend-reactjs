import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachKhachHang } from '../../../api/khachHangApi';
import { KHACH_HANG_PAGE_SIZE } from '../constants/khachHangConstants';

export const KHACH_HANG_LIST_QUERY_KEY = 'khachHangList';

export default function useDanhSachKhachHang() {
  const [draftKeyword, setDraftKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [loaiKh, setLoaiKh] = useState('');
  const [page, setPage] = useState(0);

  const queryParams = {
    page,
    size: KHACH_HANG_PAGE_SIZE,
    sort: 'id,desc',
    keyword: appliedKeyword || undefined,
    loaiKh: loaiKh || undefined,
  };

  const query = useQuery({
    queryKey: [KHACH_HANG_LIST_QUERY_KEY, queryParams],
    queryFn: () => getDanhSachKhachHang(queryParams),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  const handleSelectLoaiKh = (nextLoaiKh) => {
    setLoaiKh(nextLoaiKh);
    setPage(0);
  };

  const handleApplySearch = (event) => {
    if (event) {
      event.preventDefault();
    }
    setAppliedKeyword(draftKeyword.trim());
    setPage(0);
  };

  const handleResetFilters = () => {
    setDraftKeyword('');
    setAppliedKeyword('');
    setLoaiKh('');
    setPage(0);
  };

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = pageData?.totalElements ?? 0;
  const totalPages = pageData?.totalPages ?? 0;
  const isFiltered = Boolean(appliedKeyword || loaiKh);

  return {
    draftKeyword,
    setDraftKeyword,
    loaiKh,
    handleSelectLoaiKh,
    handleApplySearch,
    handleResetFilters,
    isFiltered,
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
