import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { guiTinNhan, moHoiThoai } from '../../../api/hoiThoaiApi';
import useAuth from '../../../hooks/useAuth';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';
import { HOI_THOAI_QUERY_KEY, themTinNhanVaoCache } from '../utils/tinNhanCache';

export default function useMoHoiThoai(batDongSanId) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [hoiThoai, setHoiThoai] = useState(null);

  const mutation = useMutation({
    mutationFn: async (noiDung) => {
      const response = await moHoiThoai(batDongSanId);
      const moi = response.data;
      setHoiThoai(moi);
      if (noiDung) {
        const sent = await guiTinNhan(moi.id, noiDung);
        if (sent?.data) {
          themTinNhanVaoCache(queryClient, moi.id, sent.data);
        }
      }
      return moi;
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [HOI_THOAI_QUERY_KEY, 'list'] });
    },
    onError: (error) => {
      showToast(
        findFieldError(error, 'batDongSanId') ||
          getErrorMessage(error, 'Không mở được cuộc trò chuyện. Vui lòng thử lại.'),
        'error',
      );
    },
  });

  return {
    hoiThoai,
    open: (noiDung) => mutation.mutate(noiDung),
    close: () => setHoiThoai(null),
    isOpening: mutation.isPending,
  };
}
