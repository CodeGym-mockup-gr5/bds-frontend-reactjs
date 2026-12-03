import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLyDoTuChoi from '../features/khach-hang/hooks/useLyDoTuChoi';
import { findFieldError, getErrorMessage } from '../utils/apiError';
import useAuth from './useAuth';
import useYeuCauDangTin from './useYeuCauDangTin';

export const YEU_CAU_MODAL = {
  XAC_NHAN: 'xacNhan',
  TU_CHOI: 'tuChoi',
  CAN_CCCD: 'canCccd',
};

const PROFILE_PATH = '/thong-tin-ca-nhan';
const SUCCESS_MESSAGE = 'Đã gửi yêu cầu đăng tin bán, vui lòng chờ Admin duyệt';
const ERROR_MESSAGE = 'Không thể gửi yêu cầu đăng tin bán lúc này';

export default function useYeuCauDangTinFlow() {
  const navigate = useNavigate();
  const { user, showToast } = useAuth();
  const mutation = useYeuCauDangTin();
  const [modalVariant, setModalVariant] = useState(null);
  const isTuChoi = Boolean(user?.laKhBan && user?.trangThaiDuyet === 'TU_CHOI');
  const lyDoTuChoi = useLyDoTuChoi({ enabled: isTuChoi });

  const closeModal = () => setModalVariant(null);

  const goToProfile = () => {
    setModalVariant(null);
    navigate(PROFILE_PATH);
  };

  const confirmYeuCau = () => {
    mutation.mutate(undefined, {
      onSuccess: (response) => {
        setModalVariant(null);
        showToast(response?.message || SUCCESS_MESSAGE, 'success');
      },
      onError: (error) => {
        if (findFieldError(error, 'soCccd')) {
          setModalVariant(YEU_CAU_MODAL.CAN_CCCD);
          return;
        }
        setModalVariant(null);
        showToast(getErrorMessage(error, ERROR_MESSAGE), 'error');
      },
    });
  };

  return {
    modalVariant,
    isTuChoi,
    lyDoTuChoi,
    isPending: mutation.isPending,
    profilePath: PROFILE_PATH,
    openXacNhan: () => setModalVariant(YEU_CAU_MODAL.XAC_NHAN),
    openTuChoi: () => setModalVariant(YEU_CAU_MODAL.TU_CHOI),
    closeModal,
    goToProfile,
    confirmYeuCau,
  };
}
