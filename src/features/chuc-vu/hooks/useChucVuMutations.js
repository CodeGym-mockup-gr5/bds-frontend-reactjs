import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createChucVu, deleteChucVu, updateChucVu } from '../../../api/chucVuApi';
import { NHAN_VIEN_QUERY_KEY } from '../../nhan-vien/constants/nhanVienConstants';
import { CHUC_VU_QUERY_KEY } from '../constants/chucVuOptions';

function useInvalidateChucVu() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: [CHUC_VU_QUERY_KEY] }),
      queryClient.invalidateQueries({ queryKey: [NHAN_VIEN_QUERY_KEY] }),
    ]);
}

export function useThemChucVu() {
  const invalidate = useInvalidateChucVu();
  return useMutation({ mutationFn: createChucVu, onSuccess: invalidate });
}

export function useSuaChucVu() {
  const invalidate = useInvalidateChucVu();
  return useMutation({
    mutationFn: ({ id, payload }) => updateChucVu(id, payload),
    onSuccess: invalidate,
  });
}

export function useXoaChucVu() {
  const invalidate = useInvalidateChucVu();
  return useMutation({ mutationFn: deleteChucVu, onSuccess: invalidate });
}
