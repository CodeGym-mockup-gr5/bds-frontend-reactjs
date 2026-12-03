import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { duyetKhachHang, tuChoiKhachHang } from '../../../api/khachHangApi';
import useAuth from '../../../hooks/useAuth';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';
import { KHACH_HANG_DETAIL_QUERY_KEY } from './useChiTietKhachHang';
import { KHACH_HANG_CHO_DUYET_QUERY_KEY } from './useDanhSachChoDuyet';
import { KHACH_HANG_LIST_QUERY_KEY } from './useDanhSachKhachHang';

export default function useDuyetKhachHang({ onApproved } = {}) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();
  const [selectedKhachHang, setSelectedKhachHang] = useState(null);
  const [rejectedKhachHang, setRejectedKhachHang] = useState(null);
  const [rejectFieldError, setRejectFieldError] = useState('');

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
    setRejectFieldError('');
    setRejectedKhachHang(khachHang);
  };

  const closeRejectModal = () => {
    if (rejectMutation.isPending) return;
    setRejectFieldError('');
    setRejectedKhachHang(null);
  };

  const clearRejectFieldError = () => {
    setRejectFieldError('');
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
      const message = getErrorMessage(
        error,
        'Không thể duyệt khách hàng lúc này. Vui lòng thử lại.',
      );
      showToast(message, 'error');
      setSelectedKhachHang(null);
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_CHO_DUYET_QUERY_KEY] });
    }
  };

  const confirmReject = async (lyDo) => {
    if (!rejectedKhachHang?.id) return;
    setRejectFieldError('');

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
      if (error?.response?.status === 400) {
        const lyDoError =
          findFieldError(error, 'lyDo') || getErrorMessage(error, 'Lý do từ chối không hợp lệ');
        setRejectFieldError(lyDoError);
        return;
      }

      const message = getErrorMessage(
        error,
        'Không thể từ chối khách hàng lúc này. Vui lòng thử lại.',
      );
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
    rejectFieldError,
    clearRejectFieldError,
    openRejectModal,
    closeRejectModal,
    confirmReject,
  };
}
