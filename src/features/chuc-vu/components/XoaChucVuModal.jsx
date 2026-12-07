import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import { formatNumber } from '../../../utils/format';
import styles from './ChucVuModal.module.css';

export default function XoaChucVuModal({
  chucVu,
  isLoading = false,
  errorMessage = '',
  onClose,
  onConfirm,
}) {
  const soNhanVien = Number(chucVu?.soNhanVien) || 0;

  return (
    <Modal
      isOpen={Boolean(chucVu)}
      onClose={isLoading ? undefined : onClose}
      title={chucVu ? `Xóa chức vụ ${chucVu.ma}?` : 'Xóa chức vụ'}
      maxWidth="440px"
      closeOnBackdropClick={false}
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onClose}
            disabled={isLoading}
          >
            Hủy
          </button>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={onConfirm}
            disabled={isLoading}
          >
            <Icon name="trash" />
            {isLoading ? 'Đang xóa...' : 'Xóa'}
          </button>
        </div>
      }
    >
      <div className={styles.confirm}>
        <span className={styles.warning}>
          <Icon name="warning" size={24} />
        </span>
        <p className={styles.question}>Bạn có thực sự muốn xóa chức vụ này?</p>
        {chucVu && <p className={styles.name}>{chucVu.ten}</p>}
        {soNhanVien > 0 && (
          <p className={styles.note}>
            {`Có ${formatNumber(soNhanVien)} nhân viên đang giữ chức vụ này. `}
            Họ vẫn giữ tên chức vụ cũ.
          </p>
        )}
        {errorMessage && (
          <p className={styles.generalError} role="alert">
            <Icon name="warning" size={16} />
            {errorMessage}
          </p>
        )}
      </div>
    </Modal>
  );
}
