import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createDuAn, deleteDuAn, updateDuAn, uploadHinhAnhDuAn } from '../../../api/duAnApi';

function useInvalidateDuAn() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ['duAn'] });
}

export function useLuuDuAn(id) {
  const invalidate = useInvalidateDuAn();
  return useMutation({
    mutationFn: (payload) => (id ? updateDuAn(id, payload) : createDuAn(payload)),
    onSuccess: invalidate,
  });
}

export function useXoaDuAn() {
  const invalidate = useInvalidateDuAn();
  return useMutation({ mutationFn: deleteDuAn, onSuccess: invalidate });
}

export function useTaiAnhDuAn() {
  return useMutation({ mutationFn: uploadHinhAnhDuAn });
}
