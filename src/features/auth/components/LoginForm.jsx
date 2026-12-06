import { useId } from 'react';
import logoColor from '../../../assets/images/logo-color.png';
import FieldError from '../../../components/FieldError';
import useLoginForm from '../hooks/useLoginForm';
import { PasswordToggleIcon, WarningCircleIcon } from './LoginIcons';
import LoginGeneralError from './LoginGeneralError';
import LoginOptionsRow from './LoginOptionsRow';
import LoginSkeleton from './LoginSkeleton';
import styles from './LoginForm.module.css';

export default function LoginForm({
  onSuccess = null,
  onCancel = null,
  onNavigateAway = null,
  onSwitchToRegister = null,
  isLoadingSkeleton = false,
  withShadow = false,
  inModal = false,
}) {
  const usernameId = useId();
  const passwordId = useId();
  const usernameErrorId = useId();
  const passwordErrorId = useId();
  const {
    tenDangNhap,
    matKhau,
    rememberMe,
    setRememberMe,
    showPassword,
    toggleShowPassword,
    fieldErrors,
    generalError,
    hasAuthError,
    isAccountLocked,
    isSubmitting,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
  } = useLoginForm(onSuccess);

  const isUsernameInvalid = Boolean(fieldErrors.tenDangNhap) || hasAuthError;
  const isPasswordInvalid = Boolean(fieldErrors.matKhau) || hasAuthError;

  return (
    <div
      className={`${styles.card} ${inModal ? styles.cardInModal : ''} ${
        withShadow ? styles.cardShadow : ''
      }`}
    >
      <div className={styles.header}>
        <img src={logoColor} alt="REALIA" className={styles.logo} />
        <h2 className={styles.title}>Đăng nhập</h2>
        <p className={styles.subtitle}>Nhập tài khoản và mật khẩu để truy cập hệ thống</p>
      </div>

      {isLoadingSkeleton ? (
        <LoginSkeleton />
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {generalError && (
            <LoginGeneralError
              message={generalError}
              isAccountLocked={isAccountLocked}
              tenDangNhap={tenDangNhap}
              onNavigateAway={onNavigateAway}
            />
          )}

          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor={usernameId} className={styles.fieldGroup}>
                <span className={styles.label}>
                  Tên đăng nhập
                  <span className={styles.requiredMark} aria-hidden="true">
                    *
                  </span>
                </span>
                <span className={styles.inputWrapper}>
                  <input
                    id={usernameId}
                    name="tenDangNhap"
                    type="text"
                    autoComplete="username"
                    placeholder="VD: nguyenvana"
                    value={tenDangNhap}
                    onChange={(e) => handleFieldChange('tenDangNhap', e.target.value)}
                    onBlur={(e) => handleFieldBlur('tenDangNhap', e.target.value)}
                    disabled={isSubmitting}
                    aria-invalid={isUsernameInvalid}
                    aria-describedby={fieldErrors.tenDangNhap ? usernameErrorId : undefined}
                    className={`${styles.input} ${isUsernameInvalid ? styles.inputError : ''}`}
                  />
                  {isUsernameInvalid && (
                    <span className={styles.inputRightControls}>
                      <span className={styles.inputErrorIcon} aria-hidden="true">
                        <WarningCircleIcon className={styles.inputErrorIcon} />
                      </span>
                    </span>
                  )}
                </span>
              </label>
              <FieldError id={usernameErrorId} message={fieldErrors.tenDangNhap} />
            </div>

            <div className={styles.field}>
              <label htmlFor={passwordId} className={styles.fieldGroup}>
                <span className={styles.label}>
                  Mật khẩu
                  <span className={styles.requiredMark} aria-hidden="true">
                    *
                  </span>
                </span>
                <span className={styles.inputWrapper}>
                  <input
                    id={passwordId}
                    name="matKhau"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={matKhau}
                    onChange={(e) => handleFieldChange('matKhau', e.target.value)}
                    onBlur={(e) => handleFieldBlur('matKhau', e.target.value)}
                    disabled={isSubmitting}
                    aria-invalid={isPasswordInvalid}
                    aria-describedby={fieldErrors.matKhau ? passwordErrorId : undefined}
                    className={`${styles.input} ${styles.inputPassword} ${
                      isPasswordInvalid ? styles.inputWithTwoIcons : ''
                    } ${isPasswordInvalid ? styles.inputError : ''}`}
                  />
                  <span className={styles.inputRightControls}>
                    {isPasswordInvalid && (
                      <span className={styles.inputErrorIcon} aria-hidden="true">
                        <WarningCircleIcon className={styles.inputErrorIcon} />
                      </span>
                    )}
                    <button
                      type="button"
                      className={styles.eyeButton}
                      onClick={toggleShowPassword}
                      aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    >
                      <PasswordToggleIcon isVisible={showPassword} />
                    </button>
                  </span>
                </span>
              </label>
              <FieldError id={passwordErrorId} message={fieldErrors.matKhau} />
            </div>

            <LoginOptionsRow
              rememberMe={rememberMe}
              onRememberChange={setRememberMe}
              tenDangNhap={tenDangNhap}
              disabled={isSubmitting}
              onNavigateAway={onNavigateAway}
            />
          </div>

          <div className={onCancel ? styles.actionsRow : undefined}>
            {onCancel && (
              <button
                type="button"
                className={styles.cancelButton}
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Hủy
              </button>
            )}
            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting && <span className={styles.spinner} aria-hidden="true" />}
              <span>{isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}</span>
            </button>
          </div>

          {onSwitchToRegister && (
            <div className={styles.footerSwitch}>
              <span>Chưa có tài khoản?</span>
              <button
                type="button"
                className={styles.switchButton}
                onClick={onSwitchToRegister}
                disabled={isSubmitting}
              >
                Đăng ký
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
