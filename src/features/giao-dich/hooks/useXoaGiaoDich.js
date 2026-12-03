import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteGiaoDich } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import {
  CHI_TIET_GIAO_DICH_QUERY_KEY,
  GIAO_DICH_QUERY_KEY,
  GOI_Y_QUERY_KEY,
} from '../constants/giaoDichOptions';

const MSG_XOA_THANH_CONG = 'Xóa thành công';
const MSG_LOI_MAC_DINH = 'Đã xảy ra lỗi, vui lòng thử lại.';

/**
 * Delete flow shared by the list (5.8.1) and the detail page (5.8.2).
 * onDeleted runs after a successful delete, e.g. to leave the detail page.
 */
export default function useXoaGiaoDich({ onDeleted = undefined } = {}) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selectedGiaoDich, setSelectedGiaoDich] = useState(null);

  const reload = () => {
    queryClient.invalidateQueries({ queryKey: [GIAO_DICH_QUERY_KEY] });
    queryClient.invalidateQueries({ queryKey: [CHI_TIET_GIAO_DICH_QUERY_KEY] });
    // Deleting a transaction in progress can make its pair a suggestion again (SRS 5.8.5).
    queryClient.invalidateQueries({ queryKey: [GOI_Y_QUERY_KEY] });
  };

  const mutation = useMutation({
    mutationFn: (id) => deleteGiaoDich(id),
    onSuccess: () => {
      setSelectedGiaoDich(null);
      reload();
      showToast(MSG_XOA_THANH_CONG, 'success');
      onDeleted?.();
    },
    onError: (error) => {
      setSelectedGiaoDich(null);
      // The row may already be gone or no longer deletable, so the data is reloaded either way.
      reload();
      showToast(getErrorMessage(error, MSG_LOI_MAC_DINH), 'error');
    },
  });

  const openDeleteModal = (giaoDich) => {
    setSelectedGiaoDich(giaoDich);
  };

  const closeDeleteModal = () => {
    if (!mutation.isPending) {
      setSelectedGiaoDich(null);
    }
  };

  const confirmDelete = () => {
    if (selectedGiaoDich?.id) {
      mutation.mutate(selectedGiaoDich.id);
    }
  };

  return {
    selectedGiaoDich,
    isDeleting: mutation.isPending,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  };
}
