import { Suspense } from 'react';
import styles from './RouteSuspense.module.css';

export function PageLoadingFallback() {
  return (
    <div className={styles.fallback} role="status" aria-live="polite" aria-busy="true">
      <div className={styles.spinner} aria-hidden="true" />
      <span>Đang tải...</span>
    </div>
  );
}

export default function RouteSuspense({ children }) {
  return <Suspense fallback={<PageLoadingFallback />}>{children}</Suspense>;
}
