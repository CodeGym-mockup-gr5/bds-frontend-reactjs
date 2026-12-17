import { useId } from 'react';
import FieldError from '../../../components/FieldError';
import { SearchIcon } from '../../../components/Icons';
import styles from '../../giao-dich/components/GiaoDichFilterCard.module.css';
import { HANH_DONG_FILTER_OPTIONS, TU_KHOA_MAX_LENGTH } from '../constants/nhatKyOptions';

export default function NhatKyFilterCard({
  filter,
  khoangNgayError = '',
  onChange,
  onSubmit,
  onReset,
  disabled = false,
}) {
  const baseId = useId();
  const denNgayErrorId = `${baseId}-den-ngay-error`;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      className={styles.card}
      role="search"
      aria-label="Lọc nhật ký"
      onSubmit={handleSubmit}
      noValidate
    >
      <label htmlFor={`${baseId}-tu-khoa`} className={`${styles.field} ${styles.keyword}`}>
        <span className={styles.label}>Từ khóa</span>
        <span className={styles.inputWrapper}>
          <SearchIcon size={16} className={styles.inputIcon} />
          <input
            id={`${baseId}-tu-khoa`}
            type="search"
            className={`${styles.control} ${styles.withIcon}`}
            placeholder="Tìm theo tài khoản, mô tả, mã request..."
            maxLength={TU_KHOA_MAX_LENGTH}
            value={filter.tuKhoa}
            onChange={(event) => onChange('tuKhoa', event.target.value)}
          />
        </span>
      </label>

      <label htmlFor={`${baseId}-hanh-dong`} className={styles.field}>
        <span className={styles.label}>Hành động</span>
        <select
          id={`${baseId}-hanh-dong`}
          className={styles.control}
          value={filter.hanhDong}
          onChange={(event) => onChange('hanhDong', event.target.value)}
        >
          {HANH_DONG_FILTER_OPTIONS.map((option) => (
            <option key={option.value || 'all'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label htmlFor={`${baseId}-tu-ngay`} className={styles.field}>
        <span className={styles.label}>Từ ngày</span>
        <input
          id={`${baseId}-tu-ngay`}
          type="date"
          className={styles.control}
          value={filter.tuNgay}
          max={filter.denNgay || undefined}
          onChange={(event) => onChange('tuNgay', event.target.value)}
        />
      </label>

      <label htmlFor={`${baseId}-den-ngay`} className={styles.field}>
        <span className={styles.label}>Đến ngày</span>
        <input
          id={`${baseId}-den-ngay`}
          type="date"
          className={khoangNgayError ? `${styles.control} ${styles.controlError}` : styles.control}
          value={filter.denNgay}
          min={filter.tuNgay || undefined}
          aria-invalid={Boolean(khoangNgayError)}
          aria-describedby={khoangNgayError ? denNgayErrorId : undefined}
          onChange={(event) => onChange('denNgay', event.target.value)}
        />
        <FieldError id={denNgayErrorId} message={khoangNgayError} />
      </label>

      <div className={styles.actions}>
        <button type="submit" className={styles.submitButton} disabled={disabled}>
          Tìm kiếm
        </button>
        <button type="button" className={styles.resetButton} onClick={onReset}>
          Xóa bộ lọc
        </button>
      </div>
    </form>
  );
}
