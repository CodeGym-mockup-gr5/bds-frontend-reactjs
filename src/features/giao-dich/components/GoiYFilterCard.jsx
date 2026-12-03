import { useId } from 'react';
import { LOAI_BDS_OPTIONS, VI_TRI_OPTIONS } from '../../bat-dong-san/constants/batDongSanOptions';
import { DIEM_OPTIONS } from '../constants/giaoDichOptions';
import styles from './GoiYFilterCard.module.css';

const ALL = { value: '', label: 'Tất cả' };

function FilterSelect({ id, label, value, options, onChange }) {
  return (
    <label htmlFor={id} className={styles.field}>
      <span className={styles.label}>{label}</span>
      <select
        id={id}
        className={styles.control}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value || 'all'} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Filters of GET /giao-dich/goi-y: property type, location and minimum score (60 to 100). */
export default function GoiYFilterCard({ filter, onChange, onSubmit, onReset, disabled = false }) {
  const baseId = useId();

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      className={styles.card}
      role="search"
      aria-label="Lọc gợi ý giao dịch"
      onSubmit={handleSubmit}
    >
      <FilterSelect
        id={`${baseId}-loai`}
        label="Loại BĐS"
        value={filter.loaiBds}
        options={[ALL, ...LOAI_BDS_OPTIONS]}
        onChange={(value) => onChange('loaiBds', value)}
      />
      <FilterSelect
        id={`${baseId}-vi-tri`}
        label="Vị trí"
        value={filter.viTri}
        options={[ALL, ...VI_TRI_OPTIONS]}
        onChange={(value) => onChange('viTri', value)}
      />
      <FilterSelect
        id={`${baseId}-diem`}
        label="Điểm tối thiểu"
        value={filter.diemToiThieu}
        options={DIEM_OPTIONS.map((diem) => ({ value: String(diem), label: `Từ ${diem} điểm` }))}
        onChange={(value) => onChange('diemToiThieu', value)}
      />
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
