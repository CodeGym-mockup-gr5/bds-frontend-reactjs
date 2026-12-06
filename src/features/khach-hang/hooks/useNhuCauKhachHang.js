import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getNhuCauCuaKhachHang } from '../../../api/nhuCauApi';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import {
  DEFAULT_PAGE_SIZE,
  NHU_CAU_KHACH_HANG_QUERY_KEY,
} from '../constants/batDongSanKhachHangConstants';
import useChiTietKhachHang from './useChiTietKhachHang';

const EMPTY_FILTER = {
  loaiBds: '',
  viTri: '',
  dienTich: '',
};

function parseDienTich(rawValue) {
  const text = String(rawValue ?? '').trim();
  if (!text) {
    return { valid: true, value: undefined };
  }
  const number = Number(text);
  if (!Number.isFinite(number) || number <= 0) {
    return { valid: false, value: undefined };
  }
  return { valid: true, value: number };
}

export default function useNhuCauKhachHang(khachHangId) {
  const { user, hasRole } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const isAdmin = hasRole([ROLES.ADMIN]);

  const [draftFilter, setDraftFilter] = useState(EMPTY_FILTER);
  const [appliedFilter, setAppliedFilter] = useState(EMPTY_FILTER);
  const [dienTichError, setDienTichError] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const customerQuery = useChiTietKhachHang(khachHangId);

  const queryParams = {
    page,
    size: pageSize,
    loaiBds: appliedFilter.loaiBds || undefined,
    viTri: appliedFilter.viTri || undefined,
    dienTich: appliedFilter.dienTich || undefined,
  };

  const query = useQuery({
    queryKey: [NHU_CAU_KHACH_HANG_QUERY_KEY, userKey, String(khachHangId), queryParams],
    queryFn: () => getNhuCauCuaKhachHang(khachHangId, queryParams),
    enabled: Boolean(khachHangId && userKey),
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

  const handleFilterChange = (field, value) => {
    setDraftFilter((prev) => ({ ...prev, [field]: value }));
    if (field === 'dienTich' && dienTichError) {
      setDienTichError('');
    }
  };

  const handleApplyFilters = (event) => {
    if (event) {
      event.preventDefault();
    }
    const parsedArea = parseDienTich(draftFilter.dienTich);
    if (!parsedArea.valid) {
      setDienTichError('Diện tích phải là số lớn hơn 0.');
      return;
    }
    setDienTichError('');
    setAppliedFilter({
      loaiBds: draftFilter.loaiBds,
      viTri: draftFilter.viTri,
      dienTich: parsedArea.value ? String(parsedArea.value) : '',
    });
    setPage(0);
  };

  const handleResetFilters = () => {
    setDraftFilter(EMPTY_FILTER);
    setAppliedFilter(EMPTY_FILTER);
    setDienTichError('');
    setPage(0);
  };

  const handlePageSizeChange = (nextSize) => {
    setPageSize(Number(nextSize));
    setPage(0);
  };

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = pageData?.totalElements ?? 0;
  const totalPages = pageData?.totalPages ?? 0;
  const displayedPage = pageData?.page ?? page;
  const isFiltered = Boolean(
    appliedFilter.loaiBds || appliedFilter.viTri || appliedFilter.dienTich,
  );
  const errorStatus =
    query.error?.response?.status ?? customerQuery.error?.response?.status ?? null;
  const errorMessage =
    query.error?.response?.data?.message || customerQuery.error?.response?.data?.message || '';
  const isInitialLoading = query.isPending || (query.isFetching && !pageData);
  const isTableLoading = isInitialLoading || (query.isFetching && query.isPlaceholderData);

  return {
    khachHang: customerQuery.khachHang,
    isCustomerLoading: customerQuery.isPending,
    isAdmin,
    draftFilter,
    dienTichError,
    isFiltered,
    page: displayedPage,
    setPage,
    pageSize,
    items,
    totalElements,
    totalPages,
    isInitialLoading,
    isTableLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    errorStatus,
    errorMessage,
    handleFilterChange,
    handleApplyFilters,
    handleResetFilters,
    handlePageSizeChange,
    refetch: () => {
      if (customerQuery.isError) {
        customerQuery.refetch();
      }
      query.refetch();
    },
  };
}
