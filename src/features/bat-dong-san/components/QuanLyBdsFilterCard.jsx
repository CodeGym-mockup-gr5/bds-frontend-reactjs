import { useId } from 'react';
import Icon from '../../../components/Icon';
import { QUAN_LY_BDS_TINH_TRANG_OPTIONS } from '../constants/quanLyBatDongSan';
import styles from './QuanLyBdsFilterCard.module.css';

export default function QuanLyBdsFilterCard({
  filter,
  errors,
  isSearching = false,
  onChangeText,
  onBlurText,
  onToggleTinhTrang,
  onSubmit,
  onReset,
}) {
  const maBdsId = useId();
  const maKhId = useId();
  const tinhTrangId = useId();
  const maBdsErrorId = useId();
  const maKhErrorId = useId();

  return (
    <div className={styles.card}>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor={maBdsId} className={styles.fieldLabel}>
            <span className={styles.label}>Mã BĐS</span>
            <input
              id={maBdsId}
              type="text"
              className={`${styles.input} ${errors.maBds ? styles.inputError : ''}`}
              placeholder="Nhập mã BĐS"
              value={filter.maBds}
              onChange={(event) => onChangeText('maBds', event.target.value)}
              onBlur={() => onBlurText('maBds')}
              aria-invalid={Boolean(errors.maBds)}
              aria-describedby={errors.maBds ? maBdsErrorId : undefined}
            />
          </label>
          {errors.maBds && (
            <p id={maBdsErrorId} className={styles.errorText} role="alert">
              <Icon name="warning" size={14} />
              <span>{errors.maBds}</span>
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={maKhId} className={styles.fieldLabel}>
            <span className={styles.label}>Mã KH</span>
            <input
              id={maKhId}
              type="text"
              className={`${styles.input} ${errors.maKh ? styles.inputError : ''}`}
              placeholder="Nhập mã KH"
              value={filter.maKh}
              onChange={(event) => onChangeText('maKh', event.target.value)}
              onBlur={() => onBlurText('maKh')}
              aria-invalid={Boolean(errors.maKh)}
              aria-describedby={errors.maKh ? maKhErrorId : undefined}
            />
          </label>
          {errors.maKh && (
            <p id={maKhErrorId} className={styles.errorText} role="alert">
              <Icon name="warning" size={14} />
              <span>{errors.maKh}</span>
            </p>
          )}
        </div>

        <fieldset className={styles.statusField}>
          <legend className={styles.label}>Tình trạng</legend>
          <div className={styles.checkboxGroup}>
            {QUAN_LY_BDS_TINH_TRANG_OPTIONS.map((option) => {
              const checkboxId = `${tinhTrangId}-${option.value}`;
              return (
                <label key={option.value} htmlFor={checkboxId} className={styles.checkboxLabel}>
                  <input
                    id={checkboxId}
                    type="checkbox"
                    className={styles.checkbox}
                    checked={filter.tinhTrang.includes(option.value)}
                    onChange={() => onToggleTinhTrang(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className={styles.actions}>
          <button type="submit" className={styles.primaryButton} disabled={isSearching}>
            <Icon name="search" size={16} />
            <span>{isSearching ? 'Đang tìm...' : 'Tìm kiếm'}</span>
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onReset}
            disabled={isSearching}
          >
            <Icon name="reset" size={16} />
            <span>Xóa bộ lọc</span>
          </button>
        </div>
      </form>
    </div>
  );
}
