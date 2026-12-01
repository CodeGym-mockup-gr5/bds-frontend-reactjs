import { useId } from 'react';
import { LOAI_KH_OPTIONS } from '../constants/khachHangConstants';
import { SearchIcon } from './KhachHangIcons';
import styles from './KhachHangFilterCard.module.css';

export default function KhachHangFilterCard({
  loaiKh,
  keyword,
  onSelectLoaiKh,
  onKeywordChange,
  onSubmit,
}) {
  const inputId = useId();

  return (
    <form className={styles.card} onSubmit={onSubmit} role="search" aria-label="Lọc khách hàng">
      <div className={styles.chipGroup} role="group" aria-label="Lọc theo loại khách hàng">
        {LOAI_KH_OPTIONS.map((option) => {
          const isActive = loaiKh === option.value;
          return (
            <button
              key={option.value || 'ALL'}
              type="button"
              className={isActive ? `${styles.chip} ${styles.chipActive}` : styles.chip}
              aria-pressed={isActive}
              onClick={() => onSelectLoaiKh(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className={styles.searchBlock}>
        <span className={styles.label} id={`${inputId}-label`}>
          Từ khóa
        </span>
        <div className={styles.searchRow}>
          <input
            id={inputId}
            type="text"
            aria-labelledby={`${inputId}-label`}
            className={styles.input}
            placeholder="Tìm theo mã KH, họ tên, số điện thoại, email..."
            value={keyword}
            onChange={(event) => onKeywordChange(event.target.value)}
          />
          <button type="submit" className={styles.searchButton}>
            <SearchIcon size={16} />
            <span>Tìm kiếm</span>
          </button>
        </div>
      </div>
    </form>
  );
}
