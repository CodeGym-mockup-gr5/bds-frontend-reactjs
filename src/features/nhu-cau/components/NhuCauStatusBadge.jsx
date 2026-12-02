import Icon from '../../../components/Icon';
import { TRANG_THAI_NHU_CAU, TRANG_THAI_NHU_CAU_LABELS } from '../constants/nhuCauOptions';
import styles from './NhuCauStatusBadge.module.css';

const TONES = {
  [TRANG_THAI_NHU_CAU.CHO_DUYET]: styles.warning,
  [TRANG_THAI_NHU_CAU.DA_DUYET]: styles.success,
};

export default function NhuCauStatusBadge({ trangThai }) {
  const label = TRANG_THAI_NHU_CAU_LABELS[trangThai];
  if (!label) return null;

  if (trangThai === TRANG_THAI_NHU_CAU.TU_CHOI) {
    return (
      <span className={`${styles.badge} ${styles.danger}`}>
        <Icon name="warning" size={14} />
        {label}
      </span>
    );
  }

  return (
    <span className={styles.badge}>
      <span className={`${styles.dot} ${TONES[trangThai]}`} aria-hidden="true" />
      {label}
    </span>
  );
}
