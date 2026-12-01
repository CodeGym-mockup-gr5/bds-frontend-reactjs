import { EMPTY_VALUE } from '../constants/giaoDichOptions';
import styles from './GiaoDichInfoCard.module.css';

function isBlank(value) {
  return value === null || value === undefined || value === '';
}

/** One titled card of label and value rows. `wide` rows take the full width. */
export default function GiaoDichInfoCard({ title, rows }) {
  return (
    <section className={styles.card} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <dl className={styles.grid}>
        {rows.map((row) => (
          <div key={row.label} className={row.wide ? `${styles.item} ${styles.wide}` : styles.item}>
            <dt className={styles.label}>{row.label}</dt>
            <dd className={styles.value}>
              {isBlank(row.value) ? <span className={styles.muted}>{EMPTY_VALUE}</span> : row.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
