import Icon from '../../../components/Icon';
import styles from './BdsKhachHangTable.module.css';

const SKELETON_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5'];

export function BdsKhachHangTableSkeleton() {
  return (
    <div
      className={styles.skeletonList}
      aria-busy="true"
      aria-label="Đang tải danh sách bất động sản"
    >
      {SKELETON_ROWS.map((rowKey) => (
        <div key={rowKey} className={styles.skeletonRow}>
          <span className={`${styles.skeletonBar} ${styles.skCode}`} />
          <span className={`${styles.skeletonBar} ${styles.skType}`} />
          <span className={`${styles.skeletonBar} ${styles.skAddress}`} />
          <span className={`${styles.skeletonBar} ${styles.skArea}`} />
          <span className={`${styles.skeletonBar} ${styles.skPrice}`} />
          <span className={`${styles.skeletonBar} ${styles.skNote}`} />
          <span className={`${styles.skeletonBar} ${styles.skStatus}`} />
          <span className={`${styles.skeletonBar} ${styles.skAction}`} />
        </div>
      ))}
    </div>
  );
}

export function BdsKhachHangEmptyData() {
  return (
    <div className={styles.stateBox}>
      <div className={styles.stateIconCircle}>
        <Icon name="home" size={24} />
      </div>
      <h3 className={styles.stateTitle}>Khách hàng chưa có bất động sản</h3>
    </div>
  );
}

export function BdsKhachHangEmptySearch({ maKh, appliedKeyword, onReset }) {
  const ownerCode = maKh || 'khách hàng';
  const desc = appliedKeyword
    ? `Thử mã BĐS hoặc địa chỉ khác trong danh sách của ${ownerCode}.`
    : `Không có bất động sản nào phù hợp với bộ lọc trong danh sách của ${ownerCode}.`;

  return (
    <div className={styles.stateBox} role="status">
      <div className={styles.stateIconCircle}>
        <Icon name="search" size={24} />
      </div>
      <h3 className={styles.stateTitle}>Không tìm thấy thông tin.</h3>
      <p className={styles.stateDesc}>{desc}</p>
      <button type="button" className={styles.stateButton} onClick={onReset}>
        Xóa tìm kiếm
      </button>
    </div>
  );
}

export function BdsKhachHangError({ isNotFound, onRetry, onBackToList }) {
  return (
    <div className={styles.stateBox} role="alert">
      <div className={`${styles.stateIconCircle} ${styles.errorCircle}`}>
        <Icon name="warning" size={24} />
      </div>
      <h3 className={styles.stateTitle}>
        {isNotFound ? 'Không tìm thấy khách hàng' : 'Không thể tải danh sách bất động sản'}
      </h3>
      <p className={styles.stateDesc}>
        {isNotFound
          ? 'Hồ sơ khách hàng không tồn tại hoặc đã bị xóa khỏi hệ thống.'
          : 'Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.'}
      </p>
      {isNotFound ? (
        <button type="button" className={styles.stateButton} onClick={onBackToList}>
          Quay lại danh sách Khách hàng
        </button>
      ) : (
        <button type="button" className={styles.stateButton} onClick={onRetry}>
          Thử lại
        </button>
      )}
    </div>
  );
}

export function BdsKhachHangInlineError({ onRetry }) {
  return (
    <div className={styles.inlineErrorBanner} role="alert">
      <div className={styles.inlineErrorContent}>
        <Icon name="warning" size={18} />
        <span>Không thể cập nhật dữ liệu mới. Đang giữ danh sách hiện có.</span>
      </div>
      <button type="button" className={styles.inlineRetryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
