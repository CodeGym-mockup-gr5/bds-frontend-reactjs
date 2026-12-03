import Modal from '../../../../components/Modal';
import { YEU_CAU_MODAL } from '../../../../hooks/useYeuCauDangTinFlow';
import styles from './YeuCauDangTinModal.module.css';

const PROFILE_ACTION = 'Cập nhật thông tin cá nhân';

function getContent(variant, lyDoTuChoi) {
  if (variant === YEU_CAU_MODAL.TU_CHOI) {
    return {
      title: 'Yêu cầu đăng tin bán bị từ chối',
      message: lyDoTuChoi
        ? `Yêu cầu đăng tin bán đã bị từ chối: ${lyDoTuChoi}`
        : 'Yêu cầu đăng tin bán đã bị từ chối.',
      note: 'Vui lòng cập nhật thông tin cá nhân rồi gửi lại yêu cầu tại trang Thông tin cá nhân.',
      actionLabel: PROFILE_ACTION,
    };
  }
  if (variant === YEU_CAU_MODAL.CAN_CCCD) {
    return {
      title: 'Cần bổ sung số CCCD',
      message: 'Vui lòng bổ sung số CCCD trước khi gửi yêu cầu',
      note: 'Cập nhật số CCCD tại trang Thông tin cá nhân rồi gửi lại yêu cầu.',
      actionLabel: PROFILE_ACTION,
    };
  }
  return {
    title: 'Xác nhận đăng tin bán',
    message: 'Bạn muốn đăng tin bán? Yêu cầu sẽ gửi Admin duyệt.',
    note: '',
    actionLabel: 'Gửi yêu cầu',
  };
}

export default function YeuCauDangTinModal({
  variant = null,
  lyDoTuChoi = '',
  isLoading = false,
  onClose,
  onConfirm,
  onGoToProfile,
}) {
  const isXacNhan = variant === YEU_CAU_MODAL.XAC_NHAN;
  const content = getContent(variant, lyDoTuChoi);
  const handleAction = isXacNhan ? onConfirm : onGoToProfile;

  return (
    <Modal
      isOpen={Boolean(variant)}
      onClose={isLoading ? undefined : onClose}
      title={content.title}
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
            disabled={isLoading}
          >
            Đóng
          </button>
          <button
            type="button"
            className={styles.confirmButton}
            onClick={handleAction}
            disabled={isLoading}
          >
            {isLoading && isXacNhan ? 'Đang gửi...' : content.actionLabel}
          </button>
        </div>
      }
    >
      <p className={styles.message}>{content.message}</p>
      {content.note && <p className={styles.note}>{content.note}</p>}
    </Modal>
  );
}
