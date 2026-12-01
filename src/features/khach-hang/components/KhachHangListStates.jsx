import { AlertCircleIcon, EmptyUsersIcon, PlusIcon } from './KhachHangIcons';
import styles from './KhachHangListStates.module.css';

const SKELETON_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5', 'row-6'];

export function KhachHangLoading() {
  return (
    <div
      className={styles.skeletonWrapper}
      aria-busy="true"
      aria-label="Đang tải danh sách khách hàng"
    >
      {SKELETON_ROWS.map((rowKey) => (
        <div key={rowKey} className={styles.skeletonRow}>
          <span className={`${styles.skeletonBar} ${styles.colCode}`} />
          <span className={`${styles.skeletonBar} ${styles.colName}`} />
          <span className={`${styles.skeletonBar} ${styles.colRole}`} />
          <span className={`${styles.skeletonBar} ${styles.colPhone}`} />
          <span className={`${styles.skeletonBar} ${styles.colEmail}`} />
          <span className={`${styles.skeletonBar} ${styles.colAction}`} />
        </div>
      ))}
    </div>
  );
}

export function KhachHangEmptyData({ onAddNew }) {
  return (
    <div className={styles.stateBox}>
      <div className={styles.iconCircle}>
        <EmptyUsersIcon size={36} />
      </div>
      <h3 className={styles.stateTitle}>Chưa có khách hàng nào</h3>
      <p className={styles.stateDesc}>
        Bắt đầu bằng việc thêm hồ sơ khách hàng mới vào hệ thống REALIA.
      </p>
      {onAddNew && (
        <button type="button" className={styles.primaryButton} onClick={onAddNew}>
          <PlusIcon size={16} />
          <span>Thêm khách hàng</span>
        </button>
      )}
    </div>
  );
}

export function KhachHangEmptySearch({ onReset }) {
  return (
    <div className={styles.stateBox} role="status">
      <div className={styles.iconCircle}>
        <EmptyUsersIcon size={36} />
      </div>
      <h3 className={styles.stateTitle}>Không tìm thấy thông tin.</h3>
      <p className={styles.stateDesc}>
        Thử thay đổi từ khóa tìm kiếm hoặc chuyển sang bộ lọc loại khách hàng khác.
      </p>
      <button type="button" className={styles.secondaryButton} onClick={onReset}>
        Đặt lại bộ lọc
      </button>
    </div>
  );
}

export function KhachHangError({ onRetry }) {
  return (
    <div className={styles.stateBox} role="alert">
      <div className={`${styles.iconCircle} ${styles.errorCircle}`}>
        <AlertCircleIcon size={36} />
      </div>
      <h3 className={styles.stateTitle}>Không thể tải danh sách khách hàng</h3>
      <p className={styles.stateDesc}>
        Đã có lỗi xảy ra khi kết nối máy chủ. Vui lòng thử lại sau ít phút.
      </p>
      <button type="button" className={styles.secondaryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
