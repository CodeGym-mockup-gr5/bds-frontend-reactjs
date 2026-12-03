import { useMutation, useQueryClient } from '@tanstack/react-query';
import { yeuCauDangTinBan } from '../api/khachHangApi';
import { KHACH_HANG_PROFILE_QUERY_KEY } from '../features/khach-hang/hooks/useKhachHangProfile';

export default function useYeuCauDangTin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: yeuCauDangTinBan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authMe'] });
      queryClient.invalidateQueries({ queryKey: KHACH_HANG_PROFILE_QUERY_KEY });
    },
  });
}
