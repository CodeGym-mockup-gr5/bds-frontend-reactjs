import { useId } from 'react';
import { Link } from 'react-router-dom';
import styles from './LoginForm.module.css';

export default function LoginOptionsRow({
  rememberMe,
  onRememberChange,
  tenDangNhap = '',
  disabled = false,
  onNavigateAway = null,
}) {
  const rememberId = useId();

  return (
    <div className={styles.optionsRow}>
      <label htmlFor={rememberId} className={styles.checkboxLabel}>
        <input
          id={rememberId}
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => onRememberChange(e.target.checked)}
          disabled={disabled}
          className={styles.checkboxInput}
        />
        <span>Nhớ mật khẩu</span>
      </label>

      <Link
        to="/quen-mat-khau"
        state={{ tenDangNhap: tenDangNhap.trim() }}
        className={styles.forgotLink}
        onClick={onNavigateAway}
      >
        Quên mật khẩu?
      </Link>
    </div>
  );
}
