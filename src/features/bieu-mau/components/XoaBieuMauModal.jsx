import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import styles from './BieuMauModal.module.css';

export default function XoaBieuMauModal({
  bieuMau,
  isLoading = false,
  errorMessage = '',
  onClose,
  onConfirm,
}) {
  return (
    <Modal
      isOpen={Boolean(bieuMau)}
      onClose={isLoading ? undefined : onClose}
      title={bieuMau ? `Xóa biểu mẫu ${bieuMau.maBm}?` : 'Xóa biểu mẫu'}
      maxWidth="440px"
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
        <p className={styles.question}>Bạn có thực sự muốn xóa biểu mẫu này?</p>
        {bieuMau && <p className={styles.name}>{bieuMau.tenBieuMau}</p>}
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
