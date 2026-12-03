import { TINH_TRANG_GIAO_DICH } from '../constants/giaoDichOptions';
import styles from './GiaoDichStatusBadge.module.css';

export default function GiaoDichStatusBadge({ tinhTrang }) {
  const status = TINH_TRANG_GIAO_DICH[tinhTrang];
  if (!status) {
    return null;
  }

  return (
    <span className={`${styles.badge} ${styles[status.tone]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {status.label}
    </span>
  );
}
