import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { deleteGiaoDich } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import { GIAO_DICH_LIST_PATH, GIAO_DICH_QUERY_KEY } from '../constants/giaoDichOptions';

const MSG_XOA_THANH_CONG = 'Xóa thành công';
const MSG_LOI_CHUNG = 'Đã xảy ra lỗi, vui lòng thử lại.';

/**
 * Delete flow shared by the list and the detail page.
 * `quayVeDanhSach` sends the user back to the list after a successful delete (detail page only).
 */
export default function useXoaGiaoDich({ quayVeDanhSach = false } = {}) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selected, setSelected] = useState(null);

  const mutation = useMutation({
    mutationFn: (id) => deleteGiaoDich(id),
    onSuccess: (response) => {
      setSelected(null);
      // Drop cached details (a deleted one would now return 404), then refresh the lists.
      queryClient.removeQueries({ queryKey: [GIAO_DICH_QUERY_KEY, 'detail'] });
      queryClient.invalidateQueries({ queryKey: [GIAO_DICH_QUERY_KEY] });
      showToast(response?.message || MSG_XOA_THANH_CONG, 'success');
      if (quayVeDanhSach) {
        navigate(GIAO_DICH_LIST_PATH, { replace: true });
      }
    },
    onError: (error) => {
      setSelected(null);
      showToast(error.response?.data?.message || MSG_LOI_CHUNG, 'error');
    },
  });

  return {
    selected,
    isDeleting: mutation.isPending,
    openConfirm: (giaoDich) => setSelected({ id: giaoDich.id, maGd: giaoDich.maGd }),
    closeConfirm: () => {
      if (!mutation.isPending) {
        setSelected(null);
      }
    },
    confirmDelete: () => {
      if (selected?.id) {
        mutation.mutate(selected.id);
      }
    },
  };
}
