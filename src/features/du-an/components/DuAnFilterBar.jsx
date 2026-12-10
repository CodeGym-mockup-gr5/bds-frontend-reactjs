import { useId, useState } from 'react';
import { ChevronDownIcon, ResetIcon, SearchIcon } from '../../../components/Icons';
import { VI_TRI_OPTIONS } from '../../bat-dong-san/constants/batDongSanOptions';
import {
  LOAI_HINH_FILTER_OPTIONS,
  TINH_TRANG_DU_AN_FILTER_OPTIONS,
  TU_KHOA_MAX_LENGTH,
} from '../constants/duAnOptions';
import styles from './DuAnFilterBar.module.css';

function ChipGroup({ label, options, value, onSelect }) {
  return (
    <div className={styles.chipRow}>
      <span className={styles.groupLabel}>{label}</span>
      <div className={styles.chips} role="group" aria-label={label}>
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value || 'all'}
              type="button"
              className={`${styles.chip} ${isSelected ? styles.selected : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function KeywordSearchForm({ initialValue, viTri, hasActiveFilters, onSearch, onViTri, onReset }) {
  const [keyword, setKeyword] = useState(initialValue);
  const selectId = useId();

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(keyword);
  };

  return (
    <form className={styles.searchRow} onSubmit={handleSubmit} noValidate>
      <div className={styles.searchBox}>
        <SearchIcon size={20} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          type="search"
          value={keyword}
          maxLength={TU_KHOA_MAX_LENGTH}
          placeholder="Tìm theo tên, mã dự án hoặc địa chỉ..."
          aria-label="Từ khóa tìm kiếm dự án"
          onChange={(event) => setKeyword(event.target.value)}
        />
      </div>

      <div className={styles.selectWrap}>
        <select
          id={selectId}
          className={styles.select}
          value={viTri}
          aria-label="Lọc theo vị trí"
          onChange={(event) => onViTri(event.target.value)}
        >
          <option value="">Tất cả vị trí</option>
          {VI_TRI_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className={styles.selectIcon} />
      </div>

      <button type="submit" className={styles.submitButton}>
        <SearchIcon size={16} />
        Tìm kiếm
      </button>

      {hasActiveFilters && (
        <button type="button" className={styles.resetButton} onClick={onReset}>
          <ResetIcon size={16} />
          Đặt lại
        </button>
      )}
    </form>
  );
}

export default function DuAnFilterBar({
  filters,
  hasActiveFilters,
  onSelectLoaiHinh,
  onSelectTinhTrang,
  onSelectViTri,
  onSearch,
  onReset,
}) {
  return (
    <section className={styles.filterCard} aria-label="Bộ lọc dự án">
      <KeywordSearchForm
        key={filters.tuKhoa}
        initialValue={filters.tuKhoa}
        viTri={filters.viTri}
        hasActiveFilters={hasActiveFilters}
        onSearch={onSearch}
        onViTri={onSelectViTri}
        onReset={onReset}
      />

      <ChipGroup
        label="Loại hình"
        options={LOAI_HINH_FILTER_OPTIONS}
        value={filters.loaiHinh}
        onSelect={onSelectLoaiHinh}
      />

      <ChipGroup
        label="Tình trạng"
        options={TINH_TRANG_DU_AN_FILTER_OPTIONS}
        value={filters.tinhTrang}
        onSelect={onSelectTinhTrang}
      />
    </section>
  );
}
