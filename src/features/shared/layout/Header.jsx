import { useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import useHeader from '../../../hooks/useHeader';
import useYeuCauDangTinFlow from '../../../hooks/useYeuCauDangTinFlow';
import useSoThongBaoChuaDoc from '../../thong-bao/hooks/useSoThongBaoChuaDoc';
import HeaderLogo from './components/HeaderLogo';
import HeaderNav from './components/HeaderNav';
import HeaderActions from './components/HeaderActions';
import YeuCauDangTinModal from './components/YeuCauDangTinModal';
import styles from './Header.module.css';

export default function Header({ onOpenLogin = null, onOpenRegister = null }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { openLoginModal, openRegisterModal, openLogoutModal, isKhachHang, showToast } = useAuth();

  const {
    user,
    isLoggedIn,
    isSellerStatusLoading,
    isSellerStatusError,
    refetchSellerStatus,
    menuItems,
  } = useHeader();

  const yeuCauFlow = useYeuCauDangTinFlow();
  const { openXacNhan, openTuChoi, isTuChoi } = yeuCauFlow;
  const { soChuaDoc } = useSoThongBaoChuaDoc();

  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const showDangTin = !location.pathname.includes('/dang-tin') && (!isLoggedIn || isKhachHang);

  const handleLogin = useCallback(
    () => (onOpenLogin ? onOpenLogin() : openLoginModal()),
    [onOpenLogin, openLoginModal],
  );

  const handleRegister = useCallback(
    () => (onOpenRegister ? onOpenRegister() : openRegisterModal()),
    [onOpenRegister, openRegisterModal],
  );

  const handleDangTinClick = useCallback(() => {
    if (!isLoggedIn) return handleLogin();
    if (isSellerStatusLoading) return undefined;
    if (isSellerStatusError || user?.laKhBan === undefined) {
      if (refetchSellerStatus) refetchSellerStatus();
      return showToast('Không thể xác nhận quyền đăng tin lúc này. Đang thử lại...', 'error');
    }
    if (user.laKhBan === false) return openXacNhan();
    if (isTuChoi) return openTuChoi();
    return navigate('/dang-tin');
  }, [
    isLoggedIn,
    handleLogin,
    isSellerStatusLoading,
    isSellerStatusError,
    user,
    navigate,
    refetchSellerStatus,
    showToast,
    openXacNhan,
    openTuChoi,
    isTuChoi,
  ]);

  const handleLogout = useCallback(() => {
    setIsAccountMenuOpen(false);
    openLogoutModal();
  }, [openLogoutModal]);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <HeaderLogo />
          <HeaderNav items={menuItems} />
        </div>

        <HeaderActions
          isLoggedIn={isLoggedIn}
          user={user}
          soChuaDoc={soChuaDoc}
          showDangTin={showDangTin}
          isSellerStatusLoading={isSellerStatusLoading}
          onOpenLogin={handleLogin}
          onOpenRegister={handleRegister}
          onLogout={handleLogout}
          onDangTinClick={handleDangTinClick}
          isAccountMenuOpen={isAccountMenuOpen}
          onToggleAccountMenu={() => setIsAccountMenuOpen((prev) => !prev)}
          onCloseAccountMenu={() => setIsAccountMenuOpen(false)}
        />
      </div>

      <YeuCauDangTinModal
        variant={yeuCauFlow.modalVariant}
        lyDoTuChoi={yeuCauFlow.lyDoTuChoi}
        isLoading={yeuCauFlow.isPending}
        onClose={yeuCauFlow.closeModal}
        onConfirm={yeuCauFlow.confirmYeuCau}
        onGoToProfile={yeuCauFlow.goToProfile}
      />
    </header>
  );
}
