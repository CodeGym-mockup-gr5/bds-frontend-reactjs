import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import styles from './XuLyNhuCauModal.module.css';

export default function DuyetNhuCauModal({ nhuCau, isPending, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={Boolean(nhuCau)}
      onClose={isPending ? undefined : onClose}
      closeOnBackdropClick={false}
      title="Duyệt nhu cầu"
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
            className={styles.primaryButton}
            onClick={onConfirm}
            disabled={isPending}
            aria-busy={isPending}
          >
            {isPending ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <Icon name="check" />
            )}
            {isPending ? 'Đang duyệt...' : 'Duyệt'}
          </button>
        </div>
      }
    >
      <p className={styles.description}>
        {'Duyệt nhu cầu '}
        <strong className={styles.code}>{nhuCau?.maNc}</strong>
        {' của '}
        <strong>{nhuCau?.tenKhachHang}</strong>?
      </p>
    </Modal>
  );
}
