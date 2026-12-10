import { TINH_TRANG_DU_AN, TINH_TRANG_DU_AN_LABELS } from '../constants/duAnOptions';
import styles from './DuAnStatusBadge.module.css';

const TONE_CLASS = {
  [TINH_TRANG_DU_AN.SAP_MO_BAN]: styles.warning,
  [TINH_TRANG_DU_AN.DANG_MO_BAN]: styles.success,
  [TINH_TRANG_DU_AN.DA_BAN_GIAO]: styles.neutral,
};

export default function DuAnStatusBadge({ tinhTrang, className = '' }) {
  const label = TINH_TRANG_DU_AN_LABELS[tinhTrang];
  if (!label) {
    return null;
  }

  return (
    <span className={`${styles.badge} ${className}`.trim()}>
      <span className={`${styles.dot} ${TONE_CLASS[tinhTrang]}`} aria-hidden="true" />
      {label}
    </span>
  );
}
