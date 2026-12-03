import { useId } from 'react';
import { LOAI_BDS_OPTIONS, VI_TRI_OPTIONS } from '../../bat-dong-san/constants/batDongSanOptions';
import styles from './NhuCauKhachHangFilterCard.module.css';

export default function NhuCauKhachHangFilterCard({
  draftFilter,
  dienTichError,
  isFiltered,
  disabled = false,
  onFilterChange,
  onApply,
  onReset,
}) {
  const loaiBdsId = useId();
  const viTriId = useId();
  const dienTichId = useId();
  const dienTichErrorId = useId();

  return (
    <section className={styles.card} aria-label="Bộ lọc nhu cầu">
      <form className={styles.form} onSubmit={onApply} noValidate>
        <label htmlFor={loaiBdsId} className={styles.field}>
          <span className={styles.label}>Loại BĐS</span>
          <select
            id={loaiBdsId}
            className={styles.control}
            value={draftFilter.loaiBds}
            disabled={disabled}
            onChange={(event) => onFilterChange('loaiBds', event.target.value)}
          >
            <option value="">Tất cả</option>
            {LOAI_BDS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor={viTriId} className={styles.field}>
          <span className={styles.label}>Vị trí</span>
          <select
            id={viTriId}
            className={styles.control}
            value={draftFilter.viTri}
            disabled={disabled}
            onChange={(event) => onFilterChange('viTri', event.target.value)}
          >
            <option value="">Tất cả</option>
            {VI_TRI_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className={styles.field}>
          <label htmlFor={dienTichId} className={styles.field}>
            <span className={styles.label}>Diện tích phù hợp (m²)</span>
            <input
              id={dienTichId}
              type="number"
              min="0"
              step="any"
              placeholder="VD: 80"
              className={
                dienTichError ? `${styles.control} ${styles.controlError}` : styles.control
              }
              value={draftFilter.dienTich}
              disabled={disabled}
              aria-invalid={Boolean(dienTichError)}
              aria-describedby={dienTichError ? dienTichErrorId : undefined}
              onChange={(event) => onFilterChange('dienTich', event.target.value)}
            />
          </label>
          {dienTichError && (
            <span id={dienTichErrorId} className={styles.errorText}>
              {dienTichError}
            </span>
          )}
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.applyButton} disabled={disabled}>
            Lọc
          </button>
          {isFiltered && (
            <button
              type="button"
              className={styles.resetButton}
              disabled={disabled}
              onClick={onReset}
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
