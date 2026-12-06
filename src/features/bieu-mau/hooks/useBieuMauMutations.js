import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBieuMau, deleteBieuMau, updateBieuMau } from '../../../api/bieuMauApi';
import { BIEU_MAU_QUERY_KEY } from '../constants/bieuMauOptions';

function useInvalidateBieuMau() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: [BIEU_MAU_QUERY_KEY] });
}

export function useThemBieuMau() {
  const invalidate = useInvalidateBieuMau();
  return useMutation({ mutationFn: createBieuMau, onSuccess: invalidate });
}

export function useSuaBieuMau() {
  const invalidate = useInvalidateBieuMau();
  return useMutation({
    mutationFn: ({ id, payload }) => updateBieuMau(id, payload),
    onSuccess: invalidate,
  });
}

export function useXoaBieuMau() {
  const invalidate = useInvalidateBieuMau();
  return useMutation({ mutationFn: deleteBieuMau, onSuccess: invalidate });
}
