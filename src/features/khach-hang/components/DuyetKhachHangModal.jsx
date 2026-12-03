import Modal from '../../../components/Modal';
import { formatPhone } from '../../../utils/format';
import { CheckIcon } from './KhachHangIcons';
import styles from './DuyetKhachHangModal.module.css';

export default function DuyetKhachHangModal({ khachHang, isApproving, onClose, onConfirm }) {
  const maKh = khachHang ? khachHang.maKh || `KH${String(khachHang.id).padStart(3, '0')}` : '';

  return (
    <Modal
      isOpen={Boolean(khachHang)}
      onClose={isApproving ? undefined : onClose}
      closeOnBackdropClick={false}
      title="Xác nhận duyệt đăng tin bán"
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
            disabled={isApproving}
          >
            Hủy
          </button>
          <button
            type="button"
            className={styles.confirmButton}
            onClick={onConfirm}
            disabled={isApproving}
          >
            <CheckIcon size={14} />
            <span>{isApproving ? 'Đang duyệt...' : 'Xác nhận duyệt'}</span>
          </button>
        </div>
      }
    >
      <div className={styles.content}>
        <p className={styles.description}>
          Kiểm tra thông tin nhân thân trước khi phê duyệt quyền đăng tin bán cho khách hàng:
        </p>

        <dl className={styles.summaryList}>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>Mã khách hàng</dt>
            <dd className={`${styles.summaryValue} ${styles.codeValue}`}>{maKh}</dd>
          </div>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>Họ và tên</dt>
            <dd className={styles.summaryValue}>{khachHang?.hoTen || '—'}</dd>
          </div>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>Số CCCD</dt>
            <dd className={`${styles.summaryValue} ${styles.tabularValue}`}>
              {khachHang?.soCccd || '—'}
            </dd>
          </div>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>Số điện thoại</dt>
            <dd className={`${styles.summaryValue} ${styles.tabularValue}`}>
              {khachHang?.soDienThoai ? formatPhone(khachHang.soDienThoai) : '—'}
            </dd>
          </div>
          <div className={styles.summaryRow}>
            <dt className={styles.summaryLabel}>Email</dt>
            <dd className={styles.summaryValue}>{khachHang?.email || '—'}</dd>
          </div>
        </dl>

        <p className={styles.noteText}>
          Sau khi duyệt, khách hàng sẽ được phép đăng tin bất động sản trên hệ thống REALIA.
        </p>
      </div>
    </Modal>
  );
}
