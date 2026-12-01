import { SearchIcon } from '../../../components/Icons';
import { TU_KHOA_MAX_LENGTH } from '../constants/giaoDichOptions';
import styles from './GiaoDichSearchCard.module.css';

export default function GiaoDichSearchCard({ value, onChange, onSubmit, disabled = false }) {
  return (
    <div className={styles.card}>
      <form className={styles.form} onSubmit={onSubmit} role="search">
        <div className={styles.inputWrapper}>
          <SearchIcon size={16} className={styles.inputIcon} />
          <input
            id="giao-dich-tu-khoa"
            type="search"
            aria-label="Tìm kiếm giao dịch"
            className={styles.input}
            placeholder="Tìm theo mã GD, mã hoặc tên nhân viên, mã hoặc tên khách hàng, mã BĐS"
            maxLength={TU_KHOA_MAX_LENGTH}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
        <button type="submit" className={styles.searchButton} disabled={disabled}>
          <SearchIcon size={16} />
          <span>Tìm kiếm</span>
        </button>
      </form>
    </div>
  );
}
