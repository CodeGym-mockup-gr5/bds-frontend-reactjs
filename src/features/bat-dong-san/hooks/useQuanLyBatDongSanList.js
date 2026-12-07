import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachBatDongSanQuanLy } from '../../../api/batDongSanApi';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import { ROLES } from '../../../utils/auth';
import {
  EMPTY_QUAN_LY_BDS_FILTER,
  QUAN_LY_BDS_PAGE_SIZE,
  QUAN_LY_BDS_QUERY_KEY,
} from '../constants/quanLyBatDongSan';
import {
  buildQuanLyBdsParams,
  getRelatedFields,
  getServerFieldErrors,
  hasFilterError,
  isQuanLyBdsFiltered,
  normalizeQuanLyBdsFilter,
  validateQuanLyBdsFilter,
} from '../utils/quanLyBdsFilter';

const MAX_RETRIES = 2;

function pickErrors(errors, fields) {
  return Object.fromEntries(fields.map((field) => [field, errors[field] || '']));
}

export default function useQuanLyBatDongSanList() {
  const { user, hasRole } = useAuth();
  const isAdmin = hasRole([ROLES.ADMIN]);
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const [draftFilter, setDraftFilter] = useState(EMPTY_QUAN_LY_BDS_FILTER);
  const [appliedFilter, setAppliedFilter] = useState(EMPTY_QUAN_LY_BDS_FILTER);
  const [clientErrors, setClientErrors] = useState({});
  const [page, setPage] = useState(0);

  const query = useQuery({
    queryKey: [QUAN_LY_BDS_QUERY_KEY, userKey, appliedFilter, page],
    queryFn: () => getDanhSachBatDongSanQuanLy(buildQuanLyBdsParams(appliedFilter, page)),
    enabled: Boolean(userKey),
    placeholderData: keepPreviousData,
    retry: (failureCount, error) => error?.response?.status !== 400 && failureCount < MAX_RETRIES,
  });

  const serverErrors = getServerFieldErrors(query.error);
  const filterErrors = Object.fromEntries(
    Object.keys(EMPTY_QUAN_LY_BDS_FILTER).map((field) => {
      const isUnchanged = draftFilter[field] === appliedFilter[field];
      const serverError = isUnchanged ? serverErrors[field] : '';
      return [field, clientErrors[field] || serverError || ''];
    }),
  );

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

  const updateErrors = (fields, filter) => {
    setClientErrors((prev) => ({
      ...prev,
      ...pickErrors(validateQuanLyBdsFilter(filter), fields),
    }));
  };

  const changeFilter = (field, value) => {
    const nextFilter = { ...draftFilter, [field]: value };
    setDraftFilter(nextFilter);
    const relatedFields = getRelatedFields(field);
    if (relatedFields.some((name) => clientErrors[name])) {
      updateErrors(relatedFields, nextFilter);
    }
  };

  const blurFilter = (field) => {
    updateErrors(getRelatedFields(field), draftFilter);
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
    const errors = validateQuanLyBdsFilter(draftFilter);
    setClientErrors(errors);
    if (hasFilterError(errors)) {
      return false;
    }
    const nextFilter = normalizeQuanLyBdsFilter(draftFilter);
    setDraftFilter(nextFilter);
    setAppliedFilter(nextFilter);
    setPage(0);
    return true;
  };

  const resetFilter = () => {
    setDraftFilter(EMPTY_QUAN_LY_BDS_FILTER);
    setAppliedFilter(EMPTY_QUAN_LY_BDS_FILTER);
    setClientErrors({});
    setPage(0);
  };

  const isFiltered = isQuanLyBdsFiltered(appliedFilter);

  return {
    isAdmin,
    draftFilter,
    filterErrors,
    isFiltered,
    changeFilter,
    blurFilter,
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
    errorMessage: getErrorMessage(query.error, ''),
    refetch: query.refetch,
  };
}
