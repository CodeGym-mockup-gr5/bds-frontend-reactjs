import { useCallback, useEffect, useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getThongBaoCuaToi,
  markAllThongBaoDaDoc,
  markThongBaoDaDoc,
} from '../../../api/thongBaoApi';
import useAuth from '../../../hooks/useAuth';
import { THONG_BAO_PAGE_SIZE, THONG_BAO_QUERY_KEY } from '../constants/thongBaoOptions';

export default function useThongBaoCuaToi() {
  const { user, showToast } = useAuth();
  const queryClient = useQueryClient();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const [page, setPage] = useState(0);
  const [chiChuaDoc, setChiChuaDoc] = useState(false);

  const query = useQuery({
    queryKey: [THONG_BAO_QUERY_KEY, 'cua-toi', userKey, page, chiChuaDoc],
    queryFn: () =>
      getThongBaoCuaToi({
        page,
        size: THONG_BAO_PAGE_SIZE,
        chiChuaDoc,
      }),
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

  const invalidateThongBaoCuaToi = () => {
    queryClient.invalidateQueries({ queryKey: [THONG_BAO_QUERY_KEY, 'cua-toi'] });
    queryClient.invalidateQueries({ queryKey: [THONG_BAO_QUERY_KEY, 'chua-doc'] });
  };

  const markDaDocMutation = useMutation({
    mutationFn: (thongBaoId) => markThongBaoDaDoc(thongBaoId),
    onSuccess: invalidateThongBaoCuaToi,
    onError: (error) => {
      const msg = error?.response?.data?.message || 'Không thể đánh dấu đã đọc';
      showToast?.(msg, 'error');
    },
  });

  const markAllDaDocMutation = useMutation({
    mutationFn: markAllThongBaoDaDoc,
    onSuccess: (response) => {
      invalidateThongBaoCuaToi();
      const count = Number(response?.data?.soDaCapNhat) || 0;
      if (count > 0) {
        showToast?.('Đã đánh dấu tất cả thông báo là đã đọc', 'success');
      }
    },
    onError: (error) => {
      const msg = error?.response?.data?.message || 'Không thể đánh dấu tất cả đã đọc';
      showToast?.(msg, 'error');
    },
  });

  const changeFilter = useCallback((nextChiChuaDoc) => {
    setChiChuaDoc(nextChiChuaDoc);
    setPage(0);
  }, []);

  return {
    page,
    setPage,
    chiChuaDoc,
    changeFilter,
    displayedPage,
    size: THONG_BAO_PAGE_SIZE,
    items,
    totalElements,
    totalPages,
    isPending: query.isPending,
    isFetching: query.isFetching,
    isError: query.isError,
    isPlaceholderData,
    refetch: query.refetch,
    markDaDoc: markDaDocMutation.mutate,
    markAllDaDoc: markAllDaDocMutation.mutate,
    isMarkingAll: markAllDaDocMutation.isPending,
  };
}
