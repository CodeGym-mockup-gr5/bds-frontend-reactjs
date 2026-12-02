import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteKhachHang } from '../../../api/khachHangApi';
import useAuth from '../../../hooks/useAuth';
import { KHACH_HANG_DETAIL_QUERY_KEY } from './useChiTietKhachHang';
import { KHACH_HANG_LIST_QUERY_KEY } from './useDanhSachKhachHang';

export default function useXoaKhachHang({ onDeleted = null } = {}) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selectedKhachHang, setSelectedKhachHang] = useState(null);

  const mutation = useMutation({
    mutationFn: (id) => deleteKhachHang(id),
    onSuccess: (responseData, deletedId) => {
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_LIST_QUERY_KEY] });
      queryClient.removeQueries({
        queryKey: [KHACH_HANG_DETAIL_QUERY_KEY, String(deletedId)],
      });
      setSelectedKhachHang(null);
      showToast(responseData?.message || 'Xóa khách hàng thành công', 'success');
      if (onDeleted) {
        onDeleted();
      }
    },
    onError: (error) => {
      setSelectedKhachHang(null);
      showToast(
        error?.response?.data?.message || 'Không thể xóa khách hàng lúc này. Vui lòng thử lại.',
        'error',
      );
    },
  });

  const openDeleteModal = (khachHang) => {
    setSelectedKhachHang(khachHang);
  };

  const closeDeleteModal = () => {
    if (!mutation.isPending) {
      setSelectedKhachHang(null);
    }
  };

  const confirmDelete = () => {
    if (selectedKhachHang?.id) {
      mutation.mutate(selectedKhachHang.id);
    }
  };

  return {
    selectedKhachHang,
    isDeleting: mutation.isPending,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  };
}
