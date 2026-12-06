import { TIEU_CHI_LABELS } from '../constants/batDongSanKhachHangConstants';
import styles from './DiemPhuHop.module.css';

function getScoreBadgeClass(score) {
  if (score >= 85) {
    return `${styles.scoreBadge} ${styles.scoreHigh}`;
  }
  return styles.scoreBadge;
}

export default function DiemPhuHop({ diemPhuHop, lyDo = [] }) {
  const reasons = Array.isArray(lyDo) ? lyDo : [];
  return (
    <>
      <span className={getScoreBadgeClass(diemPhuHop)}>{`${diemPhuHop}/100 điểm`}</span>
      {reasons.length > 0 && (
        <ul className={styles.reasonList}>
          {reasons.map((reason) => {
            const label = TIEU_CHI_LABELS[reason.tieuChi] || reason.tieuChi;
            return (
              <li key={reason.tieuChi} className={styles.reasonItem}>
                <span className={styles.reasonMetric}>
                  {`${label} (${reason.diem}/${reason.diemToiDa}):`}
                </span>{' '}
                <span>{reason.moTa}</span>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
