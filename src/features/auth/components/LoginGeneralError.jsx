import { Link } from 'react-router-dom';
import { WarningCircleIcon } from './LoginIcons';
import styles from './LoginForm.module.css';

export default function LoginGeneralError({
  message,
  isAccountLocked = false,
  tenDangNhap = '',
  onNavigateAway = null,
}) {
  return (
    <div className={styles.generalError} role="alert">
      <WarningCircleIcon className={styles.generalErrorIcon} />
      <div className={styles.generalErrorBody}>
        <span>{message}</span>
        {isAccountLocked && (
          <Link
            to="/quen-mat-khau"
            state={{ tenDangNhap: tenDangNhap.trim() }}
            className={styles.lockedResetLink}
            onClick={onNavigateAway}
          >
            Đặt lại mật khẩu để mở khóa
          </Link>
        )}
      </div>
    </div>
  );
}
