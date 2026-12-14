import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ganDuAnChoBatDongSan } from '../../../api/batDongSanApi';
import { getLuaChonDuAn } from '../../../api/duAnApi';
import useAuth from '../../../hooks/useAuth';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';
import { QUAN_LY_BDS_QUERY_KEY } from '../constants/quanLyBatDongSan';

const INVALIDATE_KEYS = ['batDongSan', QUAN_LY_BDS_QUERY_KEY, 'duAn'];

export default function useGanDuAn({ batDongSanId, isOpen, onSaved }) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();

  const luaChon = useQuery({
    queryKey: ['duAn', 'luaChon'],
    queryFn: getLuaChonDuAn,
    enabled: isOpen,
  });

  const mutation = useMutation({
    mutationFn: (duAnId) => ganDuAnChoBatDongSan(batDongSanId, duAnId),
    onSuccess: (response) => {
      INVALIDATE_KEYS.forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }));
      showToast(response?.message || 'Cập nhật dự án thành công', 'success');
      onSaved();
    },
    onError: (error) => {
      if (findFieldError(error, 'duAnId')) return;
      showToast(getErrorMessage(error, 'Không thể cập nhật dự án. Vui lòng thử lại.'), 'error');
    },
  });

  return {
    options: luaChon.data?.data || [],
    isLoadingOptions: luaChon.isLoading,
    isOptionsError: luaChon.isError,
    fieldError: findFieldError(mutation.error, 'duAnId'),
    isSaving: mutation.isPending,
    save: mutation.mutate,
    reset: mutation.reset,
  };
}
