import Modal from '../../../components/Modal';
import styles from './XoaKhachHangModal.module.css';

export default function XoaCccdConfirmModal({ isOpen, soCccd, onCancel, onConfirm }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      closeOnBackdropClick={false}
      title="Xóa số CCCD của khách này?"
      footer={
        <div className={styles.actions}>
          <button type="button" className={styles.cancelButton} onClick={onCancel}>
            Hủy
          </button>
          <button type="button" className={styles.deleteButton} onClick={onConfirm}>
            Xóa CCCD và lưu
          </button>
        </div>
      }
    >
      <div className={styles.content}>
        <p className={styles.description}>Số CCCD hiện tại sẽ bị xóa khỏi hồ sơ khách hàng</p>
        <div className={styles.customerCard}>
          <span className={styles.customerName}>{soCccd}</span>
        </div>
      </div>
    </Modal>
  );
}
