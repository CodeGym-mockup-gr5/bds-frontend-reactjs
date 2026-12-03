import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { duyetKhachHang, tuChoiKhachHang } from '../../../api/khachHangApi';
import useAuth from '../../../hooks/useAuth';
import { KHACH_HANG_DETAIL_QUERY_KEY } from './useChiTietKhachHang';
import { KHACH_HANG_CHO_DUYET_QUERY_KEY } from './useDanhSachChoDuyet';
import { KHACH_HANG_LIST_QUERY_KEY } from './useDanhSachKhachHang';

export default function useDuyetKhachHang({ onApproved } = {}) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selectedKhachHang, setSelectedKhachHang] = useState(null);
  const [rejectedKhachHang, setRejectedKhachHang] = useState(null);

  const invalidateKhachHangQueries = () => {
    queryClient.invalidateQueries({ queryKey: [KHACH_HANG_CHO_DUYET_QUERY_KEY] });
    queryClient.invalidateQueries({ queryKey: [KHACH_HANG_LIST_QUERY_KEY] });
    queryClient.invalidateQueries({ queryKey: [KHACH_HANG_DETAIL_QUERY_KEY] });
  };

  const approveMutation = useMutation({
    mutationFn: (id) => duyetKhachHang(id),
  });

  const rejectMutation = useMutation({
    mutationFn: ({ id, lyDo }) => tuChoiKhachHang(id, lyDo),
  });

  const openApproveModal = (khachHang) => {
    setSelectedKhachHang(khachHang);
  };

  const closeApproveModal = () => {
    if (approveMutation.isPending) return;
    setSelectedKhachHang(null);
  };

  const openRejectModal = (khachHang) => {
    setRejectedKhachHang(khachHang);
  };

  const closeRejectModal = () => {
    if (rejectMutation.isPending) return;
    setRejectedKhachHang(null);
  };

  const confirmApprove = async () => {
    if (!selectedKhachHang?.id) return;

    try {
      const responseData = await approveMutation.mutateAsync(selectedKhachHang.id);
      invalidateKhachHangQueries();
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

  const confirmReject = async (lyDo) => {
    if (!rejectedKhachHang?.id) return;

    try {
      const responseData = await rejectMutation.mutateAsync({
        id: rejectedKhachHang.id,
        lyDo,
      });
      invalidateKhachHangQueries();
      showToast(responseData?.message || 'Từ chối khách hàng thành công', 'success');
      setRejectedKhachHang(null);
      if (onApproved) {
        onApproved();
      }
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Không thể từ chối khách hàng lúc này. Vui lòng thử lại.';
      showToast(message, 'error');
      setRejectedKhachHang(null);
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_CHO_DUYET_QUERY_KEY] });
    }
  };

  return {
    selectedKhachHang,
    isApproving: approveMutation.isPending,
    openApproveModal,
    closeApproveModal,
    confirmApprove,
    rejectedKhachHang,
    isRejecting: rejectMutation.isPending,
    openRejectModal,
    closeRejectModal,
    confirmReject,
  };
}
