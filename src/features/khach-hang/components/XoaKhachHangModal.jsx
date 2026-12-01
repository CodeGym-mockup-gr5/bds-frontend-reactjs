import Modal from '../../../components/Modal';
import { TrashIcon } from './KhachHangIcons';
import styles from './XoaKhachHangModal.module.css';

function formatLoaiKhachText(khachHang) {
  if (!khachHang) return '';
  const labels = [];
  if (khachHang.laKhMua) labels.push('Khách mua');
  if (khachHang.laKhBan) labels.push('Khách bán');
  return labels.join(' · ');
}

export default function XoaKhachHangModal({ khachHang, isDeleting, onClose, onConfirm }) {
  const roleText = formatLoaiKhachText(khachHang);

  return (
    <Modal
      isOpen={Boolean(khachHang)}
      onClose={isDeleting ? undefined : onClose}
      closeOnBackdropClick={false}
      title="Xóa khách hàng"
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
            <TrashIcon size={14} />
            <span>{isDeleting ? 'Đang xóa...' : 'Xóa khách hàng'}</span>
          </button>
        </div>
      }
    >
      <div className={styles.content}>
        <p className={styles.description}>Bạn có chắc chắn muốn xóa khách hàng</p>

        <div className={styles.customerCard}>
          <span className={styles.customerCode}>{khachHang?.maKh}</span>
          <span className={styles.customerName}>{khachHang?.hoTen}</span>
          {roleText && <span className={styles.customerRole}>{roleText}</span>}
        </div>

        <p className={styles.warningText}>
          Hồ sơ khách hàng sẽ được ẩn khỏi danh sách nhưng vẫn giữ lịch sử giao dịch liên quan.
        </p>
      </div>
    </Modal>
  );
}
