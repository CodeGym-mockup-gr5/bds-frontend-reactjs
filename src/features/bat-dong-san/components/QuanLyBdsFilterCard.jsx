import { useId } from 'react';
import Icon from '../../../components/Icon';
import { QUAN_LY_BDS_TINH_TRANG_OPTIONS } from '../constants/quanLyBatDongSan';
import { FilterInput } from './QuanLyBdsFilterFields';
import { QuanLyBdsRangeFilters, QuanLyBdsSelectFilters } from './QuanLyBdsThuocTinhFilter';
import styles from './QuanLyBdsFilterCard.module.css';

export default function QuanLyBdsFilterCard({
  filter,
  errors,
  isSearching = false,
  onChange,
  onBlur,
  onToggleTinhTrang,
  onSubmit,
  onReset,
}) {
  const tinhTrangId = useId();

  return (
    <div className={styles.card}>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <FilterInput
          name="maBds"
          label="Mã BĐS"
          placeholder="Nhập mã BĐS"
          value={filter.maBds}
          error={errors.maBds}
          onChange={onChange}
          onBlur={onBlur}
        />
        <FilterInput
          name="maKh"
          label="Mã KH"
          placeholder="Nhập mã KH"
          value={filter.maKh}
          error={errors.maKh}
          onChange={onChange}
          onBlur={onBlur}
        />
        <QuanLyBdsSelectFilters filter={filter} onChange={onChange} />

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

        <QuanLyBdsRangeFilters
          filter={filter}
          errors={errors}
          onChange={onChange}
          onBlur={onBlur}
        />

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
