import { AlertIcon, SearchXIcon } from '../../../components/Icons';
import styles from '../../giao-dich/components/GiaoDichListStates.module.css';

export function NhatKyLoading() {
  return (
    <div className={styles.stateContainer} role="status" aria-busy="true">
      <p className={styles.description}>Đang tải nhật ký...</p>
    </div>
  );
}

export function NhatKyEmpty({ onClear = null }) {
  return (
    <div className={styles.stateContainer} role="status">
      <SearchXIcon className={styles.mutedIcon} size={48} />
      <p className={styles.title}>Không tìm thấy thông tin.</p>
      {onClear && (
        <button type="button" className={styles.secondaryButton} onClick={onClear}>
          Xóa bộ lọc
        </button>
      )}
    </div>
  );
}

export function NhatKyError({ onRetry }) {
  return (
    <div className={styles.stateContainer} role="alert">
      <AlertIcon className={styles.errorIcon} size={48} />
      <p className={styles.title}>Không tải được nhật ký</p>
      <p className={styles.description}>Đã có lỗi kết nối hoặc máy chủ.</p>
      <button type="button" className={styles.primaryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
