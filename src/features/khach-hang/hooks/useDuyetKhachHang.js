import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { duyetKhachHang } from '../../../api/khachHangApi';
import useAuth from '../../../hooks/useAuth';
import { KHACH_HANG_DETAIL_QUERY_KEY } from './useChiTietKhachHang';
import { KHACH_HANG_CHO_DUYET_QUERY_KEY } from './useDanhSachChoDuyet';
import { KHACH_HANG_LIST_QUERY_KEY } from './useDanhSachKhachHang';

export default function useDuyetKhachHang({ onApproved } = {}) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selectedKhachHang, setSelectedKhachHang] = useState(null);

  const mutation = useMutation({
    mutationFn: (id) => duyetKhachHang(id),
  });

  const openApproveModal = (khachHang) => {
    setSelectedKhachHang(khachHang);
  };

  const closeApproveModal = () => {
    if (mutation.isPending) return;
    setSelectedKhachHang(null);
  };

  const confirmApprove = async () => {
    if (!selectedKhachHang?.id) return;

    try {
      const responseData = await mutation.mutateAsync(selectedKhachHang.id);
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_CHO_DUYET_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_LIST_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_DETAIL_QUERY_KEY] });
      showToast(responseData?.message || 'Duyệt khách hàng thành công', 'success');
      setSelectedKhachHang(null);
      if (onApproved) {
        onApproved();
      }
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Không thể duyệt khách hàng lúc này. Vui lòng thử lại.';
      showToast(message, 'error');
      setSelectedKhachHang(null);
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_CHO_DUYET_QUERY_KEY] });
    }
  };

  return {
    selectedKhachHang,
    isApproving: mutation.isPending,
    openApproveModal,
    closeApproveModal,
    confirmApprove,
  };
}
