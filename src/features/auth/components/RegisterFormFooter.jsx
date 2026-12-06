import styles from './RegisterForm.module.css';

export default function RegisterFormFooter({ isSubmitting, onCancel, onSwitchToLogin = null }) {
  return (
    <div className={styles.bottomRow}>
      {onSwitchToLogin ? (
        <div className={styles.footerSwitch}>
          <span>Đã có tài khoản?</span>
          <button
            type="button"
            className={styles.switchButton}
            onClick={onSwitchToLogin}
            disabled={isSubmitting}
          >
            Đăng nhập
          </button>
        </div>
      ) : (
        <span />
      )}

      <div className={styles.actionsRow}>
        <button
          type="button"
          className={styles.cancelButton}
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Hủy
        </button>
        <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
          {isSubmitting && <span className={styles.spinner} aria-hidden="true" />}
          <span>{isSubmitting ? 'Đang đăng ký...' : 'Đăng ký'}</span>
        </button>
      </div>
    </div>
  );
}
