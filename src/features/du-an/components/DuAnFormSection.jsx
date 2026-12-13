import { useId } from 'react';
import styles from './DuAnForm.module.css';

export default function DuAnFormSection({ title, children, grid = true }) {
  const titleId = useId();
  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.sectionTitle}>
        {title}
      </h2>
      <div className={grid ? styles.grid : undefined}>{children}</div>
    </section>
  );
}
