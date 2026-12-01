import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getDanhSachNhuCau, getThongKeTrangThaiNhuCau } from '../../../api/nhuCauApi';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import { NHU_CAU_NOI_BO_QUERY_KEY, NHU_CAU_THONG_KE_QUERY_KEY } from '../constants/nhuCauOptions';
import {
  DIEN_TICH_ERROR,
  EMPTY_NOI_BO_FILTER,
  buildNhuCauNoiBoParams,
  hasActiveNoiBoFilter,
  normalizeDienTich,
} from '../utils/nhuCauFilter';

export default function useNhuCauNoiBo() {
  const { user, hasRole } = useAuth();
  const isAdmin = hasRole([ROLES.ADMIN]);
  const [draftFilter, setDraftFilter] = useState(EMPTY_NOI_BO_FILTER);
  const [appliedFilter, setAppliedFilter] = useState(EMPTY_NOI_BO_FILTER);
  const [selectedTrangThai, setSelectedTrangThai] = useState('');
  const [page, setPage] = useState(0);
  const [dienTichError, setDienTichError] = useState('');
  const trangThai = isAdmin ? selectedTrangThai : '';

  const query = useQuery({
    queryKey: [NHU_CAU_NOI_BO_QUERY_KEY, user?.id, appliedFilter, trangThai, page],
    queryFn: () => getDanhSachNhuCau(buildNhuCauNoiBoParams(appliedFilter, trangThai, page)),
    placeholderData: keepPreviousData,
    enabled: Boolean(user?.id),
  });

  const thongKeQuery = useQuery({
    queryKey: [NHU_CAU_THONG_KE_QUERY_KEY, user?.id],
    queryFn: getThongKeTrangThaiNhuCau,
    enabled: Boolean(user?.id) && isAdmin,
  });

  const pageData = query.data?.data;
  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = Number(pageData?.totalElements) || 0;
  const totalPages = Number(pageData?.totalPages) || 0;

  if (!query.isPlaceholderData && totalPages > 0 && page >= totalPages) {
    setPage(totalPages - 1);
  }

  const changeDraft = (name, value) => {
    setDraftFilter((prev) => ({ ...prev, [name]: value }));
    if (name === 'dienTich' && dienTichError) setDienTichError('');
  };

  const applyFilter = () => {
    const dienTich = normalizeDienTich(draftFilter.dienTich);
    if (dienTich === null) {
      setDienTichError(DIEN_TICH_ERROR);
      return;
    }
    const q = draftFilter.q.trim();
    setDienTichError('');
    setDraftFilter((prev) => ({ ...prev, q }));
    setAppliedFilter({ ...draftFilter, q, dienTich });
    setPage(0);
  };

  const resetFilter = () => {
    setDraftFilter(EMPTY_NOI_BO_FILTER);
    setAppliedFilter(EMPTY_NOI_BO_FILTER);
    setSelectedTrangThai('');
    setDienTichError('');
    setPage(0);
  };

  const selectTrangThai = (value) => {
    setSelectedTrangThai(value);
    setPage(0);
  };

  return {
    isAdmin,
    draftFilter,
    dienTichError,
    changeDraft,
    applyFilter,
    resetFilter,
    trangThai,
    selectTrangThai,
    thongKe: thongKeQuery.data?.data,
    isFiltered: Boolean(trangThai) || hasActiveNoiBoFilter(appliedFilter),
    page,
    setPage,
    items,
    totalElements,
    totalPages,
    isPending: query.isPending,
    isRecoveringPage: query.isFetching && items.length === 0 && totalElements > 0,
    isFetching: query.isFetching,
    isPlaceholderData: query.isPlaceholderData,
    isError: query.isError,
    refetch: query.refetch,
  };
}
