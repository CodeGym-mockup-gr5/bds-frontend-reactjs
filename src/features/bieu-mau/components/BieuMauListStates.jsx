import Icon from '../../../components/Icon';
import styles from './BieuMauListStates.module.css';

const SKELETON_KEYS = Array.from({ length: 6 }, (_, index) => `skeleton-${index + 1}`);

export function BieuMauLoading() {
  return (
    <div className={styles.card} role="status" aria-busy="true">
      <p className={styles.srOnly}>Đang tải danh sách biểu mẫu...</p>
      <ul className={styles.skeletonList} aria-hidden="true">
        {SKELETON_KEYS.map((key) => (
          <li key={key} className={styles.skeletonRow}>
            <span className={`${styles.skeleton} ${styles.skeletonCode}`} />
            <span className={`${styles.skeleton} ${styles.skeletonName}`} />
            <span className={`${styles.skeleton} ${styles.skeletonContent}`} />
            <span className={`${styles.skeleton} ${styles.skeletonActions}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BieuMauEmpty({ onAdd = undefined }) {
  return (
    <div className={`${styles.card} ${styles.panel}`}>
      <span className={styles.illustration}>
        <Icon name="file" size={32} />
      </span>
      <p className={styles.title}>Chưa có biểu mẫu nào</p>
      {onAdd && (
        <button type="button" className={styles.primaryButton} onClick={onAdd}>
          <Icon name="plus" />
          Thêm biểu mẫu
        </button>
      )}
    </div>
  );
}

export function BieuMauError({ onRetry }) {
  return (
    <div className={`${styles.card} ${styles.panel}`} role="alert">
      <span className={`${styles.illustration} ${styles.illustrationError}`}>
        <Icon name="warning" size={32} />
      </span>
      <p className={styles.title}>Không thể tải danh sách biểu mẫu</p>
      <p className={styles.text}>Đã có lỗi khi tải dữ liệu. Vui lòng thử lại.</p>
      <button type="button" className={styles.primaryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
