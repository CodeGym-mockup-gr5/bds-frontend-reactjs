import BatDongSanCardSkeleton from '../../bat-dong-san/components/BatDongSanCardSkeleton';
import { SearchIcon, WarningIcon } from './NhuCauIcons';
import styles from './NhuCauListStates.module.css';
import gridStyles from './GoiYBdsResults.module.css';

const SKELETON_KEYS = ['skeleton-1', 'skeleton-2', 'skeleton-3', 'skeleton-4'];
const BACK_LABEL = 'Trở về danh sách nhu cầu';

const ERROR_CONTENT = {
  403: { title: 'Không tìm thấy nhu cầu', text: 'Nhu cầu không tồn tại hoặc đã bị xóa.' },
  404: { title: 'Không tìm thấy nhu cầu', text: 'Nhu cầu không tồn tại hoặc đã bị xóa.' },
  409: {
    title: 'Nhu cầu chưa được duyệt nên chưa có gợi ý',
    text: 'Gợi ý bất động sản chỉ có sau khi Admin duyệt nhu cầu.',
  },
};

export function GoiYBdsLoading() {
  return (
    <div role="status" aria-busy="true" aria-label="Đang tải bất động sản phù hợp">
      <div className={gridStyles.grid} aria-hidden="true">
        {SKELETON_KEYS.map((key) => (
          <BatDongSanCardSkeleton key={key} />
        ))}
      </div>
    </div>
  );
}

export function GoiYBdsEmpty({ onBack }) {
  return (
    <div className={styles.panel} role="status">
      <span className={styles.illustration}>
        <SearchIcon className={styles.illustrationIcon} />
      </span>
      <p className={styles.title}>Chưa có BĐS phù hợp với nhu cầu này</p>
      <p className={styles.text}>
        Hệ thống chỉ gợi ý bất động sản có sẵn, cùng loại và đạt từ 60 điểm phù hợp trở lên.
      </p>
      <button type="button" className={styles.secondaryButton} onClick={onBack}>
        {BACK_LABEL}
      </button>
    </div>
  );
}

export function GoiYBdsError({ errorStatus, errorMessage, onRetry, onBack }) {
  const known = ERROR_CONTENT[errorStatus];
  return (
    <div className={styles.panel} role="alert">
      <span className={`${styles.illustration} ${styles.illustrationError}`}>
        <WarningIcon className={styles.illustrationIcon} />
      </span>
      <p className={styles.title}>{known ? known.title : 'Không thể tải gợi ý bất động sản'}</p>
      <p className={styles.text}>
        {known ? known.text : errorMessage || 'Đã có lỗi khi tải dữ liệu. Vui lòng thử lại.'}
      </p>
      {known ? (
        <button type="button" className={styles.secondaryButton} onClick={onBack}>
          {BACK_LABEL}
        </button>
      ) : (
        <button type="button" className={styles.primaryButton} onClick={onRetry}>
          Thử lại
        </button>
      )}
    </div>
  );
}
