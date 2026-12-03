import { Link } from 'react-router-dom';
import { AlertIcon, SearchXIcon } from '../../../components/Icons';
import { GIAO_DICH_LIST_PATH } from '../constants/giaoDichOptions';
import styles from './GiaoDichListStates.module.css';
import skeleton from './ChiTietGiaoDichStates.module.css';

const SKELETON_FIELDS = ['f-1', 'f-2', 'f-3', 'f-4', 'f-5', 'f-6'];

function SkeletonCard() {
  return (
    <div className={skeleton.card}>
      <div className={skeleton.title} />
      <div className={skeleton.grid}>
        {SKELETON_FIELDS.map((field) => (
          <div key={field} className={skeleton.field}>
            <div className={skeleton.label} />
            <div className={skeleton.value} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChiTietGiaoDichLoading() {
  return (
    <>
      <span role="status" className={styles.srOnly}>
        Đang tải chi tiết giao dịch...
      </span>
      <div className={skeleton.layout} aria-busy="true">
        <div className={skeleton.column}>
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <SkeletonCard />
      </div>
    </>
  );
}

export function ChiTietGiaoDichNotFound() {
  return (
    <div className={`${styles.stateContainer} ${skeleton.panel}`} role="status">
      <SearchXIcon className={styles.mutedIcon} size={48} />
      <p className={styles.title}>Không tìm thấy giao dịch</p>
      <p className={styles.description}>Giao dịch không tồn tại hoặc đã bị xóa.</p>
      <Link to={GIAO_DICH_LIST_PATH} className={`${styles.secondaryButton} ${skeleton.linkButton}`}>
        Về danh sách giao dịch
      </Link>
    </div>
  );
}

export function ChiTietGiaoDichError({ message, onRetry }) {
  return (
    <div className={`${styles.stateContainer} ${skeleton.panel}`} role="alert">
      <AlertIcon className={styles.errorIcon} size={48} />
      <p className={styles.title}>Không tải được chi tiết giao dịch</p>
      <p className={styles.description}>{message}</p>
      <button type="button" className={styles.primaryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
