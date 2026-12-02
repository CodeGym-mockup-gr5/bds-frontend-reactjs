import { TRANG_THAI_CHIPS } from '../constants/nhuCauOptions';
import styles from './NhuCauTrangThaiChips.module.css';

export default function NhuCauTrangThaiChips({ value, counts = undefined, onSelect }) {
  return (
    <div className={styles.chips} role="group" aria-label="Lọc theo trạng thái">
      {TRANG_THAI_CHIPS.map((chip) => {
        const isSelected = chip.value === value;
        const count = counts?.[chip.countKey];
        return (
          <button
            key={chip.countKey}
            type="button"
            className={isSelected ? `${styles.chip} ${styles.selected}` : styles.chip}
            aria-pressed={isSelected}
            onClick={() => onSelect(chip.value)}
          >
            {chip.label}
            {count !== undefined && count !== null && ` · ${count}`}
          </button>
        );
      })}
    </div>
  );
}
