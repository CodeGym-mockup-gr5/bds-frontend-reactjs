import { useId } from 'react';
import { SearchIcon } from '../../../components/Icons';
import { TINH_TRANG_FILTER_OPTIONS, TU_KHOA_MAX_LENGTH } from '../constants/giaoDichOptions';
import styles from './GiaoDichFilterCard.module.css';

export default function GiaoDichFilterCard({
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
      aria-label="Lọc giao dịch"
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
            placeholder="Tìm theo mã GD, mã/tên khách hàng, mã BĐS..."
            maxLength={TU_KHOA_MAX_LENGTH}
            value={filter.tuKhoa}
            onChange={(event) => onChange('tuKhoa', event.target.value)}
          />
        </span>
      </label>

      <label htmlFor={`${baseId}-tinh-trang`} className={styles.field}>
        <span className={styles.label}>Tình trạng</span>
        <select
          id={`${baseId}-tinh-trang`}
          className={styles.control}
          value={filter.tinhTrang}
          onChange={(event) => onChange('tinhTrang', event.target.value)}
        >
          {TINH_TRANG_FILTER_OPTIONS.map((option) => (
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
        {khoangNgayError && (
          <span id={denNgayErrorId} className={styles.errorText} role="alert">
            {khoangNgayError}
          </span>
        )}
      </label>

      <div className={styles.actions}>
        <button type="submit" className={styles.submitButton} disabled={disabled}>
          Tìm kiếm
        </button>
        <button type="button" className={styles.resetButton} onClick={onReset}>
          Đặt lại
        </button>
      </div>
    </form>
  );
}
