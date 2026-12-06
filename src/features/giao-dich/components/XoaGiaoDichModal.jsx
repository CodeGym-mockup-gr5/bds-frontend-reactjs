import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import { formatCurrency } from '../../../utils/format';
import { EMPTY_VALUE } from '../constants/giaoDichOptions';
import GiaoDichStatusBadge from './GiaoDichStatusBadge';
import styles from './XoaGiaoDichModal.module.css';

export default function XoaGiaoDichModal({ giaoDich, isDeleting, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={Boolean(giaoDich)}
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
            <Icon name="trash" size={14} />
            <span>{isDeleting ? 'Đang xóa...' : 'Xóa giao dịch'}</span>
          </button>
        </div>
      }
    >
      <div className={styles.content}>
        <p className={styles.description}>Bạn có chắc chắn muốn xóa giao dịch</p>

        <div className={styles.infoCard}>
          <span className={styles.code}>{giaoDich?.maGd}</span>
          <span className={styles.value}>{formatCurrency(giaoDich?.soTien) || EMPTY_VALUE}</span>
          <GiaoDichStatusBadge tinhTrang={giaoDich?.tinhTrang} />
        </div>

        <p className={styles.warningText}>Hành động này không thể hoàn tác.</p>
      </div>
    </Modal>
  );
}
