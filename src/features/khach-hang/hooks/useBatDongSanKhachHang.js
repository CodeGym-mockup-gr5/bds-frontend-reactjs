import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { getBatDongSanCuaKhachHang } from '../../../api/batDongSanApi';
import { getNhuCauCuaKhachHang } from '../../../api/nhuCauApi';
import useAuth from '../../../hooks/useAuth';
import {
  BAT_DONG_SAN_KHACH_HANG_QUERY_KEY,
  DEFAULT_PAGE_SIZE,
  NHU_CAU_KHACH_HANG_SUMMARY_QUERY_KEY,
} from '../constants/batDongSanKhachHangConstants';

export function useBatDongSanKhachHangSummary(khachHangId) {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const query = useQuery({
    queryKey: [BAT_DONG_SAN_KHACH_HANG_QUERY_KEY, 'summary', userKey, String(khachHangId)],
    queryFn: () => getBatDongSanCuaKhachHang(khachHangId, { page: 0, size: 1 }),
    enabled: Boolean(khachHangId && userKey),
    staleTime: 1000 * 30,
    retry: false,
  });

  return {
    thongKe: query.data?.data?.thongKe || null,
    isPending: query.isPending,
  };
}

export function useNhuCauKhachHangSummary(khachHangId) {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const query = useQuery({
    queryKey: [NHU_CAU_KHACH_HANG_SUMMARY_QUERY_KEY, userKey, String(khachHangId)],
    queryFn: () => getNhuCauCuaKhachHang(khachHangId, { page: 0, size: 1 }),
    enabled: Boolean(khachHangId && userKey),
    staleTime: 1000 * 30,
    retry: false,
  });

  const totalElements = query.data?.data?.totalElements;

  return {
    totalNhuCau: typeof totalElements === 'number' ? totalElements : null,
    isPending: query.isPending,
  };
}

export default function useBatDongSanKhachHang(khachHangId) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const [draftKeyword, setDraftKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [tinhTrang, setTinhTrang] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const queryParams = {
    page,
    size: pageSize,
    sort: 'ngayDang,desc',
    tinhTrang: tinhTrang || undefined,
    tuKhoa: appliedKeyword || undefined,
  };

  const query = useQuery({
    queryKey: [BAT_DONG_SAN_KHACH_HANG_QUERY_KEY, userKey, String(khachHangId), queryParams],
    queryFn: () => getBatDongSanCuaKhachHang(khachHangId, queryParams),
    enabled: Boolean(khachHangId && userKey),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  const handleSelectTinhTrang = (nextTinhTrang) => {
    setTinhTrang(nextTinhTrang);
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
    setTinhTrang('');
    setPage(0);
  };

  const handlePageSizeChange = (nextSize) => {
    setPageSize(Number(nextSize));
    setPage(0);
  };

  const handleXemNhuCau = (batDongSan) => {
    if (!batDongSan?.id || batDongSan.tinhTrang === 'DA_BAN') {
      return;
    }
    navigate(`/admin/khach-hang/${khachHangId}/bat-dong-san/${batDongSan.id}/nhu-cau-phu-hop`);
  };

  const payload = query.data?.data;
  const khachHang = payload?.khachHang || null;
  const thongKe = payload?.thongKe || { tatCa: 0, coSan: 0, daBan: 0 };
  const pageData = payload?.danhSachBatDongSan;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = pageData?.totalElements ?? 0;
  const totalPages = pageData?.totalPages ?? 0;
  const displayedPage = pageData?.page ?? page;
  const isFiltered = Boolean(appliedKeyword || tinhTrang);
  const isInitialLoading = query.isPending || (query.isFetching && !payload);
  const isTableLoading = isInitialLoading || (query.isFetching && query.isPlaceholderData);

  return {
    khachHang,
    thongKe,
    draftKeyword,
    setDraftKeyword,
    appliedKeyword,
    tinhTrang,
    isFiltered,
    page: displayedPage,
    setPage,
    pageSize,
    handlePageSizeChange,
    handleSelectTinhTrang,
    handleApplySearch,
    handleResetFilters,
    handleXemNhuCau,
    items,
    totalElements,
    totalPages,
    isInitialLoading,
    isTableLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
