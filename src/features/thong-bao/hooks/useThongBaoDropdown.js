import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getThongBaoCuaToi,
  markAllThongBaoDaDoc,
  markThongBaoDaDoc,
} from '../../../api/thongBaoApi';
import useAuth from '../../../hooks/useAuth';
import { THONG_BAO_QUERY_KEY } from '../constants/thongBaoOptions';

const DROPDOWN_LIMIT = 5;

export default function useThongBaoDropdown(isOpen) {
  const { user, isLoggedIn, showToast } = useAuth();
  const queryClient = useQueryClient();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;

  const query = useQuery({
    queryKey: [THONG_BAO_QUERY_KEY, 'dropdown', userKey],
    queryFn: () =>
      getThongBaoCuaToi({
        page: 0,
        size: DROPDOWN_LIMIT,
        chiChuaDoc: false,
      }),
    enabled: Boolean(isOpen && isLoggedIn && userKey),
  });

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: [THONG_BAO_QUERY_KEY, 'dropdown'] });
    queryClient.invalidateQueries({ queryKey: [THONG_BAO_QUERY_KEY, 'cua-toi'] });
    queryClient.invalidateQueries({ queryKey: [THONG_BAO_QUERY_KEY, 'chua-doc'] });
  };

  const markDaDocMutation = useMutation({
    mutationFn: (thongBaoId) => markThongBaoDaDoc(thongBaoId),
    onSuccess: invalidateAll,
  });

  const markAllDaDocMutation = useMutation({
    mutationFn: markAllThongBaoDaDoc,
    onSuccess: (response) => {
      invalidateAll();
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

  const items = Array.isArray(query.data?.data?.content) ? query.data.data.content : [];

  return {
    items,
    isPending: query.isPending,
    isError: query.isError,
    refetch: query.refetch,
    markDaDoc: markDaDocMutation.mutate,
    markAllDaDoc: markAllDaDocMutation.mutate,
    isMarkingAll: markAllDaDocMutation.isPending,
  };
}
