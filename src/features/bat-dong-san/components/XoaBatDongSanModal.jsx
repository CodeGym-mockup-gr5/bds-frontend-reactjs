import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import styles from './XoaBatDongSanModal.module.css';

export default function XoaBatDongSanModal({ item, isDeleting = false, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={Boolean(item)}
      onClose={isDeleting ? null : onClose}
      closeOnBackdropClick={!isDeleting}
      title="Xác nhận xóa bất động sản"
      maxWidth="460px"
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
            <Icon name="trash" size={16} />
            <span>{isDeleting ? 'Đang xóa...' : 'Xác nhận xóa'}</span>
          </button>
        </div>
      }
    >
      <p className={styles.content}>
        Bạn có chắc chắn muốn xóa bất động sản{' '}
        <strong className={styles.code}>{item?.maBds}</strong> không? Hành động này không thể hoàn
        tác.
      </p>
    </Modal>
  );
}
