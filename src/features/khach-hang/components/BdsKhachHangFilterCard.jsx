import { useId } from 'react';
import Icon from '../../../components/Icon';
import { TINH_TRANG_FILTERS } from '../constants/batDongSanKhachHangConstants';
import styles from './BdsKhachHangFilterCard.module.css';

export default function BdsKhachHangFilterCard({
  maKh,
  draftKeyword,
  tinhTrang,
  thongKe,
  disabled = false,
  onKeywordChange,
  onSelectTinhTrang,
  onSubmit,
}) {
  const searchInputId = useId();
  const helperText = maKh ? `Chỉ tìm trong BĐS của ${maKh}` : 'Chỉ tìm trong BĐS của khách hàng';

  return (
    <section className={styles.card} aria-label="Tìm kiếm và lọc bất động sản">
      <form className={styles.searchRow} onSubmit={onSubmit} role="search">
        <div className={styles.inputBox}>
          <span className={styles.searchIcon} aria-hidden="true">
            <Icon name="search" size={16} />
          </span>
          <input
            id={searchInputId}
            type="text"
            className={styles.input}
            aria-label="Tìm theo mã BĐS hoặc địa chỉ"
            placeholder="Tìm theo mã BĐS hoặc địa chỉ"
            value={draftKeyword}
            onChange={(event) => onKeywordChange(event.target.value)}
            disabled={disabled}
          />
        </div>

        <button type="submit" className={styles.searchButton} disabled={disabled}>
          Tìm kiếm
        </button>

        <span className={styles.searchHint}>{helperText}</span>
      </form>

      <div className={styles.chipRow} role="group" aria-label="Lọc theo tình trạng bất động sản">
        {TINH_TRANG_FILTERS.map((option) => {
          const isActive = tinhTrang === option.value;
          const count = thongKe?.[option.countKey] ?? 0;
          return (
            <button
              key={option.value || 'ALL'}
              type="button"
              className={isActive ? `${styles.chip} ${styles.chipActive}` : styles.chip}
              aria-pressed={isActive}
              disabled={disabled}
              onClick={() => onSelectTinhTrang(option.value)}
            >
              {`${option.label} · ${count}`}
            </button>
          );
        })}
      </div>
    </section>
  );
}
