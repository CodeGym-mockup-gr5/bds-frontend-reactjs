import { EMPTY_VALUE } from '../constants/giaoDichOptions';
import styles from './GiaoDichInfoField.module.css';

export default function GiaoDichInfoField({ label, children = null, fullWidth = false }) {
  const isEmpty = children === null || children === undefined || children === '';

  return (
    <div className={fullWidth ? `${styles.field} ${styles.fullWidth}` : styles.field}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>
        {isEmpty ? <span className={styles.muted}>{EMPTY_VALUE}</span> : children}
      </dd>
    </div>
  );
}
