import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import styles from './XuLyNhuCauModal.module.css';

export default function XoaNhuCauModal({ nhuCau, isPending, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={Boolean(nhuCau)}
      onClose={isPending ? undefined : onClose}
      closeOnBackdropClick={false}
      title={`Xóa nhu cầu ${nhuCau?.maNc ?? ''}?`}
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onClose}
            disabled={isPending}
          >
            Hủy
          </button>
          <button
            type="button"
            className={styles.dangerButton}
            onClick={onConfirm}
            disabled={isPending}
            aria-busy={isPending}
          >
            {isPending ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <Icon name="trash" />
            )}
            {isPending ? 'Đang xóa...' : 'Xóa'}
          </button>
        </div>
      }
    >
      <p className={styles.description}>Nhu cầu đã xóa không khôi phục được.</p>
    </Modal>
  );
}
