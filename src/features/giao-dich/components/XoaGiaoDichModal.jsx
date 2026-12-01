import Modal from '../../../components/Modal';
import styles from './XoaGiaoDichModal.module.css';

export default function XoaGiaoDichModal({ isOpen, maGd, isDeleting, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={isDeleting ? undefined : onClose}
      closeOnBackdropClick={false}
      title="Xóa giao dịch"
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
            disabled={isDeleting}
          >
            Hủy
          </button>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Đang xóa...' : 'Xóa'}
          </button>
        </div>
      }
    >
      {/* Q28: exact confirm text. */}
      <p className={styles.question}>Bạn có thực sự muốn xóa hay không?</p>
      {maGd && <p className={styles.code}>{`Giao dịch ${maGd}`}</p>}
    </Modal>
  );
}
