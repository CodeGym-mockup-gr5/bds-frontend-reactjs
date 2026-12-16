import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { moHoiThoai } from '../../../api/hoiThoaiApi';
import useAuth from '../../../hooks/useAuth';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';
import { HOI_THOAI_QUERY_KEY } from '../utils/tinNhanCache';

export default function useMoHoiThoai(batDongSanId) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [hoiThoai, setHoiThoai] = useState(null);

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await moHoiThoai(batDongSanId);
      setHoiThoai(response.data);
      return response.data;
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
    open: () => mutation.mutate(),
    close: () => setHoiThoai(null),
    isOpening: mutation.isPending,
  };
}
