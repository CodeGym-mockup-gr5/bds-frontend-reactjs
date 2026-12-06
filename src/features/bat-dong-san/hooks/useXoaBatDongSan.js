import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteBatDongSan } from '../../../api/batDongSanApi';
import useAuth from '../../../hooks/useAuth';
import { QUAN_LY_BDS_QUERY_KEY } from '../constants/quanLyBatDongSan';

export default function useXoaBatDongSan({ onDeleted } = {}) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selectedBds, setSelectedBds] = useState(null);

  const mutation = useMutation({
    mutationFn: (id) => deleteBatDongSan(id),
    onSuccess: (response, id) => {
      setSelectedBds(null);
      queryClient.invalidateQueries({ queryKey: [QUAN_LY_BDS_QUERY_KEY] });
      showToast(response?.message || 'Xóa bất động sản thành công', 'success');
      onDeleted?.(id);
    },
    onError: (error) => {
      setSelectedBds(null);
      const status = error?.response?.status;
      if (status === 404 || status === 409) {
        queryClient.invalidateQueries({ queryKey: [QUAN_LY_BDS_QUERY_KEY] });
      }
      const message =
        error?.response?.data?.message || 'Không thể xóa bất động sản. Vui lòng thử lại.';
      showToast(message, 'error');
    },
  });

  const openDeleteModal = (item) => {
    setSelectedBds(item);
  };

  const closeDeleteModal = () => {
    if (!mutation.isPending) {
      setSelectedBds(null);
    }
  };

  const confirmDelete = () => {
    if (selectedBds && !mutation.isPending) {
      mutation.mutate(selectedBds.id);
    }
  };

  return {
    selectedBds,
    isDeleting: mutation.isPending,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  };
}
