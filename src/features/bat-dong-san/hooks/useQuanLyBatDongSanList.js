import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachBatDongSanQuanLy } from '../../../api/batDongSanApi';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import {
  EMPTY_QUAN_LY_BDS_FILTER,
  QUAN_LY_BDS_MAX_CODE_LENGTH,
  QUAN_LY_BDS_PAGE_SIZE,
  QUAN_LY_BDS_QUERY_KEY,
} from '../constants/quanLyBatDongSan';

function validateFilterField(value, fieldLabel) {
  const trimmed = value.trim();
  if (trimmed.length > QUAN_LY_BDS_MAX_CODE_LENGTH) {
    return `${fieldLabel} tối đa ${QUAN_LY_BDS_MAX_CODE_LENGTH} ký tự`;
  }
  return '';
}

function buildSearchParams(filter, page) {
  const params = {
    page,
    size: QUAN_LY_BDS_PAGE_SIZE,
  };
  if (filter.maBds) {
    params.maBds = filter.maBds;
  }
  if (filter.maKh) {
    params.maKh = filter.maKh;
  }
  if (filter.tinhTrang.length > 0) {
    params.tinhTrang = filter.tinhTrang;
  }
  return params;
}

export default function useQuanLyBatDongSanList() {
  const { user, hasRole } = useAuth();
  const isAdmin = hasRole([ROLES.ADMIN]);
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const [draftFilter, setDraftFilter] = useState(EMPTY_QUAN_LY_BDS_FILTER);
  const [appliedFilter, setAppliedFilter] = useState(EMPTY_QUAN_LY_BDS_FILTER);
  const [filterErrors, setFilterErrors] = useState({ maBds: '', maKh: '' });
  const [page, setPage] = useState(0);

  const tinhTrangKey = appliedFilter.tinhTrang.join(',');

  const query = useQuery({
    queryKey: [
      QUAN_LY_BDS_QUERY_KEY,
      userKey,
      appliedFilter.maBds,
      appliedFilter.maKh,
      tinhTrangKey,
      page,
    ],
    queryFn: () => getDanhSachBatDongSanQuanLy(buildSearchParams(appliedFilter, page)),
    enabled: Boolean(userKey),
    placeholderData: keepPreviousData,
  });

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = Number(pageData?.totalElements) || 0;
  const totalPages = Number(pageData?.totalPages) || 0;
  const displayedPage = Number.isInteger(pageData?.page) ? pageData.page : page;
  const { isPlaceholderData } = query;

  useEffect(() => {
    if (!isPlaceholderData && totalPages > 0 && page >= totalPages) {
      setPage(totalPages - 1);
    }
  }, [isPlaceholderData, totalPages, page]);

  const changeTextFilter = (field, value) => {
    setDraftFilter((prev) => ({ ...prev, [field]: value }));
    if (filterErrors[field]) {
      const label = field === 'maBds' ? 'Mã bất động sản' : 'Mã khách hàng';
      setFilterErrors((prev) => ({ ...prev, [field]: validateFilterField(value, label) }));
    }
  };

  const blurTextFilter = (field) => {
    const label = field === 'maBds' ? 'Mã bất động sản' : 'Mã khách hàng';
    setFilterErrors((prev) => ({
      ...prev,
      [field]: validateFilterField(draftFilter[field], label),
    }));
  };

  const toggleTinhTrang = (statusValue) => {
    setDraftFilter((prev) => {
      const exists = prev.tinhTrang.includes(statusValue);
      const nextTinhTrang = exists
        ? prev.tinhTrang.filter((item) => item !== statusValue)
        : [...prev.tinhTrang, statusValue];
      return { ...prev, tinhTrang: nextTinhTrang };
    });
  };

  const applyFilter = (event) => {
    if (event) {
      event.preventDefault();
    }
    const maBdsError = validateFilterField(draftFilter.maBds, 'Mã bất động sản');
    const maKhError = validateFilterField(draftFilter.maKh, 'Mã khách hàng');
    setFilterErrors({ maBds: maBdsError, maKh: maKhError });
    if (maBdsError || maKhError) {
      return false;
    }

    setAppliedFilter({
      maBds: draftFilter.maBds.trim(),
      maKh: draftFilter.maKh.trim(),
      tinhTrang: [...draftFilter.tinhTrang],
    });
    setPage(0);
    return true;
  };

  const resetFilter = () => {
    setDraftFilter(EMPTY_QUAN_LY_BDS_FILTER);
    setAppliedFilter(EMPTY_QUAN_LY_BDS_FILTER);
    setFilterErrors({ maBds: '', maKh: '' });
    setPage(0);
  };

  const isFiltered = Boolean(
    appliedFilter.maBds || appliedFilter.maKh || appliedFilter.tinhTrang.length > 0,
  );

  return {
    isAdmin,
    draftFilter,
    filterErrors,
    isFiltered,
    changeTextFilter,
    blurTextFilter,
    toggleTinhTrang,
    applyFilter,
    resetFilter,
    page,
    setPage,
    displayedPage,
    pageSize: QUAN_LY_BDS_PAGE_SIZE,
    items,
    totalElements,
    totalPages,
    isPending: query.isPending,
    isFetching: query.isFetching,
    isPlaceholderData,
    isError: query.isError,
    errorMessage: query.error?.response?.data?.message || '',
    refetch: query.refetch,
  };
}
