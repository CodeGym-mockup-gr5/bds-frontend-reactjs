import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteGiaoDich } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import { GIAO_DICH_QUERY_KEY } from '../constants/giaoDichOptions';

const MSG_XOA_THANH_CONG = 'Xóa thành công';
const MSG_LOI_MAC_DINH = 'Đã xảy ra lỗi, vui lòng thử lại.';

export default function useXoaGiaoDich() {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selectedGiaoDich, setSelectedGiaoDich] = useState(null);

  const mutation = useMutation({
    mutationFn: (id) => deleteGiaoDich(id),
    onSuccess: () => {
      setSelectedGiaoDich(null);
      queryClient.invalidateQueries({ queryKey: [GIAO_DICH_QUERY_KEY] });
      showToast(MSG_XOA_THANH_CONG, 'success');
    },
    onError: (error) => {
      setSelectedGiaoDich(null);
      // The row may already be gone or no longer deletable, so the list is reloaded either way.
      queryClient.invalidateQueries({ queryKey: [GIAO_DICH_QUERY_KEY] });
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
