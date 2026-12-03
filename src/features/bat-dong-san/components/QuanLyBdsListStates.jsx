import Icon from '../../../components/Icon';
import styles from './QuanLyBdsListStates.module.css';

const SKELETON_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5', 'row-6'];

export function QuanLyBdsLoading({ canDelete = false }) {
  return (
    <div className={styles.card} role="status" aria-busy="true">
      <p className={styles.srOnly}>Đang tải danh sách bất động sản...</p>
      <div className={styles.skeletonHeader} aria-hidden="true">
        <span className={`${styles.skeleton} ${styles.skeletonCode}`} />
        <span className={`${styles.skeleton} ${styles.skeletonCustomer}`} />
        <span className={`${styles.skeleton} ${styles.skeletonCode}`} />
        <span className={`${styles.skeleton} ${styles.skeletonCode}`} />
      </div>
      <ul className={styles.skeletonList} aria-hidden="true">
        {SKELETON_ROWS.map((key) => (
          <li key={key} className={styles.skeletonRow}>
            <span className={`${styles.skeleton} ${styles.skeletonCode}`} />
            <span className={`${styles.skeleton} ${styles.skeletonCustomer}`} />
            <span className={`${styles.skeleton} ${styles.skeletonBadge}`} />
            <div className={styles.skeletonActions}>
              <span className={`${styles.skeleton} ${styles.skeletonButton}`} />
              {canDelete && <span className={`${styles.skeleton} ${styles.skeletonButtonSmall}`} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function QuanLyBdsEmpty() {
  return (
    <div className={`${styles.card} ${styles.panel}`} role="status">
      <span className={styles.illustration}>
        <Icon name="home" size={32} />
      </span>
      <p className={styles.title}>Chưa có bất động sản nào</p>
      <p className={styles.text}>Hiện tại trung tâm chưa có tin đăng bất động sản nào.</p>
    </div>
  );
}

export function QuanLyBdsNoResult({ onReset }) {
  return (
    <div className={`${styles.card} ${styles.panel}`} role="status">
      <span className={styles.illustration}>
        <Icon name="search" size={32} />
      </span>
      <p className={styles.title}>Không tìm thấy thông tin.</p>
      <p className={styles.text}>Thử điều chỉnh mã bất động sản, mã khách hàng hoặc tình trạng.</p>
      <button type="button" className={styles.secondaryButton} onClick={onReset}>
        <Icon name="reset" size={16} />
        <span>Xóa bộ lọc</span>
      </button>
    </div>
  );
}

export function QuanLyBdsError({ message = '', onRetry }) {
  return (
    <div className={`${styles.card} ${styles.panel}`} role="alert">
      <span className={`${styles.illustration} ${styles.illustrationError}`}>
        <Icon name="warning" size={32} />
      </span>
      <p className={styles.title}>Không thể tải danh sách bất động sản</p>
      <p className={styles.text}>{message || 'Đã có lỗi khi tải dữ liệu. Vui lòng thử lại.'}</p>
      <button type="button" className={styles.primaryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
