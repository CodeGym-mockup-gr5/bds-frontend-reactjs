import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { deleteGiaoDich } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import { GIAO_DICH_LIST_PATH, GIAO_DICH_QUERY_KEY } from '../constants/giaoDichOptions';

const MSG_XOA_THANH_CONG = 'Xóa thành công';
const MSG_LOI_CHUNG = 'Đã xảy ra lỗi, vui lòng thử lại.';

export default function useXoaGiaoDich(id) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: () => deleteGiaoDich(id),
    onSuccess: (response) => {
      setIsConfirmOpen(false);
      // Drop the deleted detail instead of refetching it (it would now return 404), refresh the lists.
      queryClient.removeQueries({ queryKey: [GIAO_DICH_QUERY_KEY, 'detail'] });
      queryClient.invalidateQueries({ queryKey: [GIAO_DICH_QUERY_KEY] });
      showToast(response?.message || MSG_XOA_THANH_CONG, 'success');
      navigate(GIAO_DICH_LIST_PATH, { replace: true });
    },
    onError: (error) => {
      setIsConfirmOpen(false);
      showToast(error.response?.data?.message || MSG_LOI_CHUNG, 'error');
    },
  });

  return {
    isConfirmOpen,
    isDeleting: mutation.isPending,
    openConfirm: () => setIsConfirmOpen(true),
    closeConfirm: () => {
      if (!mutation.isPending) {
        setIsConfirmOpen(false);
      }
    },
    confirmDelete: () => mutation.mutate(),
  };
}
