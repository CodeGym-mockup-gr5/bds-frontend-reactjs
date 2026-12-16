import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getChiTietGiaoDichThongKe, getThongKe } from '../../../api/thongKeApi';
import useAuth from '../../../hooks/useAuth';
import {
  THANG_TRONG_NAM,
  THONG_KE_PAGE_SIZE,
  THONG_KE_QUERY_KEY,
} from '../constants/thongKeOptions';
import { getCurrentVietnamPeriod } from '../utils/thongKeFormat';

function buildQueryParams(nam, thang, page) {
  const params = { nam, page, size: THONG_KE_PAGE_SIZE };
  if (thang !== null) {
    params.thang = thang;
  }
  return params;
}

function buildTwelveMonths(rawList) {
  const map = new Map();
  if (Array.isArray(rawList)) {
    rawList.forEach((item) => {
      const month = Number(item?.thang);
      if (month >= 1 && month <= 12) {
        map.set(month, Number(item?.soGiaoDichThanhCong) || 0);
      }
    });
  }
  return THANG_TRONG_NAM.map((month) => ({
    thang: month,
    soGiaoDichThanhCong: map.get(month) ?? 0,
  }));
}

function buildYearOptions(danhSachNam, selectedYear, currentYear) {
  const years = new Set([currentYear, selectedYear]);
  if (Array.isArray(danhSachNam)) {
    danhSachNam.forEach((year) => {
      const parsed = Number(year);
      if (Number.isInteger(parsed) && parsed >= 2000 && parsed <= 2100) {
        years.add(parsed);
      }
    });
  }
  return Array.from(years).sort((a, b) => b - a);
}

export default function useThongKe() {
  const { user } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const initialPeriod = getCurrentVietnamPeriod();

  const [nam, setNam] = useState(initialPeriod.nam);
  const [thang, setThang] = useState(initialPeriod.thang);
  const [page, setPage] = useState(0);

  const overviewQuery = useQuery({
    queryKey: [THONG_KE_QUERY_KEY, 'overview', userKey, nam, thang],
    queryFn: () => getThongKe(buildQueryParams(nam, thang, 0)),
    enabled: Boolean(userKey),
  });

  const pageQuery = useQuery({
    queryKey: [THONG_KE_QUERY_KEY, 'transactions', userKey, nam, thang, page],
    queryFn: () => getChiTietGiaoDichThongKe(buildQueryParams(nam, thang, page)),
    enabled: Boolean(userKey) && page > 0,
    placeholderData: keepPreviousData,
  });

  const overviewData = overviewQuery.data?.data;
  const pagedPayload = page > 0 ? pageQuery.data?.data : overviewData;
  const pageData = pagedPayload?.chiTietGiaoDich;

  const items = Array.isArray(pageData?.content) ? pageData.content : [];
  const totalElements = Number(pageData?.totalElements) || 0;
  const totalPages = Number(pageData?.totalPages) || 0;
  const displayedPage = Number.isInteger(pageData?.page) ? pageData.page : page;

  useEffect(() => {
    if (page > 0 && !pageQuery.isPlaceholderData && totalPages > 0 && page >= totalPages) {
      setPage(totalPages - 1);
    }
  }, [page, pageQuery.isPlaceholderData, totalPages]);

  const currentPeriod = getCurrentVietnamPeriod();
  const yearOptions = buildYearOptions(overviewData?.danhSachNam, nam, currentPeriod.nam);
  const bieuDoTheoThang = buildTwelveMonths(overviewData?.bieuDoTheoThang);

  const isOverviewLoading = overviewQuery.isPending || (overviewQuery.isFetching && !overviewData);
  const isBackgroundFetching = Boolean(overviewData) && overviewQuery.isFetching;
  const isOverviewError = overviewQuery.isError && !overviewData && !overviewQuery.isFetching;

  const isTableLoading =
    page > 0 ? pageQuery.isPending || (pageQuery.isFetching && !pageData) : isOverviewLoading;
  const isTableFetching = page > 0 ? pageQuery.isFetching && !isTableLoading : isBackgroundFetching;
  const isTableError = page > 0 ? pageQuery.isError && !pageQuery.isFetching : isOverviewError;

  const handleYearChange = (nextYear) => {
    setNam(Number(nextYear));
    setPage(0);
  };

  const handleMonthChange = (nextMonth) => {
    setThang(nextMonth === '' || nextMonth === null ? null : Number(nextMonth));
    setPage(0);
  };

  const handleGoToCurrentMonth = () => {
    const latest = getCurrentVietnamPeriod();
    setNam(latest.nam);
    setThang(latest.thang);
    setPage(0);
  };

  const handleRetryOverview = () => {
    overviewQuery.refetch();
  };

  const handleRetryTable = () => {
    if (page > 0) {
      pageQuery.refetch();
      return;
    }
    overviewQuery.refetch();
  };

  return {
    nam,
    thang,
    page,
    displayedPage,
    pageSize: THONG_KE_PAGE_SIZE,
    currentPeriod,
    yearOptions,
    soGiaoDichThanhCong: Number(overviewData?.soGiaoDichThanhCong) || 0,
    tongThuNhap: overviewData?.tongThuNhap ?? null,
    kyTruoc: overviewData?.kyTruoc ?? null,
    phanTramSoGiaoDich: overviewData?.phanTramSoGiaoDich ?? null,
    phanTramThuNhap: overviewData?.phanTramThuNhap ?? null,
    bieuDoTheoThang,
    items,
    totalElements,
    totalPages,
    tongGiaCaTrang: pagedPayload?.tongGiaCaTrang ?? null,
    tongLoiNhuanTrang: pagedPayload?.tongLoiNhuanTrang ?? null,
    tongGiaCaKy: pagedPayload?.tongGiaCaKy ?? overviewData?.tongGiaCaKy ?? null,
    tongLoiNhuanKy: pagedPayload?.tongLoiNhuanKy ?? overviewData?.tongLoiNhuanKy ?? null,
    isOverviewLoading,
    isBackgroundFetching,
    isOverviewError,
    isTableLoading,
    isTableFetching,
    isTableError,
    isCurrentMonthSelected: nam === currentPeriod.nam && thang === currentPeriod.thang,
    handleYearChange,
    handleMonthChange,
    handleGoToCurrentMonth,
    setPage,
    handleRetryOverview,
    handleRetryTable,
  };
}
