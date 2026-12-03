import useAuth from '../../../hooks/useAuth';
import useYeuCauDangTinFlow from '../../../hooks/useYeuCauDangTinFlow';

export const QUYEN_DANG_TIN = {
  DANG_TAI: 'dangTai',
  KHONG_XAC_DINH: 'khongXacDinh',
  CHUA_DANG_KY: 'chuaDangKy',
  CHO_DUYET: 'choDuyet',
  TU_CHOI: 'tuChoi',
  DA_DUYET: 'daDuyet',
};

function resolveQuyen(user, isLoading, isError) {
  if (isLoading) return QUYEN_DANG_TIN.DANG_TAI;
  if (isError || typeof user?.laKhBan !== 'boolean') return QUYEN_DANG_TIN.KHONG_XAC_DINH;
  if (!user.laKhBan) return QUYEN_DANG_TIN.CHUA_DANG_KY;
  if (user.trangThaiDuyet === 'TU_CHOI') return QUYEN_DANG_TIN.TU_CHOI;
  return user.trangThaiDuyet === 'DA_DUYET' ? QUYEN_DANG_TIN.DA_DUYET : QUYEN_DANG_TIN.CHO_DUYET;
}

export default function useQuyenDangTin() {
  const { user, isSellerStatusLoading, isSellerStatusError, refetchMe } = useAuth();
  const yeuCauFlow = useYeuCauDangTinFlow();

  const quyen = resolveQuyen(user, isSellerStatusLoading, isSellerStatusError);

  return {
    user,
    quyen,
    canDangTin: quyen === QUYEN_DANG_TIN.DA_DUYET,
    refetchQuyen: refetchMe,
    lyDoTuChoi: yeuCauFlow.lyDoTuChoi,
    profilePath: yeuCauFlow.profilePath,
    yeuCauModalVariant: yeuCauFlow.modalVariant,
    isYeuCauPending: yeuCauFlow.isPending,
    openYeuCauModal: yeuCauFlow.openXacNhan,
    closeYeuCauModal: yeuCauFlow.closeModal,
    confirmYeuCau: yeuCauFlow.confirmYeuCau,
    goToProfile: yeuCauFlow.goToProfile,
  };
}
