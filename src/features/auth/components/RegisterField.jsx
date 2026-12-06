import { useId } from 'react';
import FieldError from '../../../components/FieldError';
import { PasswordToggleIcon, WarningCircleIcon } from './LoginIcons';
import styles from './RegisterForm.module.css';

export default function RegisterField({
  name,
  label,
  required = false,
  optionalText = '',
  type = 'text',
  placeholder = '',
  autoComplete = 'off',
  value,
  error = '',
  disabled = false,
  isPassword = false,
  isPasswordVisible = false,
  onTogglePassword = null,
  onChange,
  onFocus = undefined,
  onBlur,
}) {
  const fieldId = useId();
  const errorId = useId();
  const isInvalid = Boolean(error);
  const resolvedPasswordType = isPasswordVisible ? 'text' : 'password';
  const inputType = isPassword ? resolvedPasswordType : type;

  return (
    <div className={styles.field}>
      <label htmlFor={fieldId} className={styles.fieldGroup}>
        <span className={styles.label}>
          {label}
          {required && (
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          )}
          {optionalText && <span className={styles.optionalHint}>{optionalText}</span>}
        </span>

        <span className={styles.inputWrapper}>
          <input
            id={fieldId}
            name={name}
            type={inputType}
            autoComplete={autoComplete}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            onFocus={onFocus}
            onBlur={(e) => onBlur(name, e.target.value)}
            disabled={disabled}
            aria-invalid={isInvalid}
            aria-describedby={isInvalid ? errorId : undefined}
            className={`${styles.input} ${isPassword ? styles.inputPassword : ''} ${
              isPassword && isInvalid ? styles.inputWithTwoIcons : ''
            } ${isInvalid ? styles.inputError : ''}`}
          />

          {(isInvalid || isPassword) && (
            <span className={styles.inputRightControls}>
              {isInvalid && (
                <span className={styles.inputErrorIcon} aria-hidden="true">
                  <WarningCircleIcon className={styles.inputErrorIcon} />
                </span>
              )}
              {isPassword && (
                <button
                  type="button"
                  className={styles.eyeButton}
                  onClick={onTogglePassword}
                  aria-label={isPasswordVisible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  <PasswordToggleIcon isVisible={isPasswordVisible} />
                </button>
              )}
            </span>
          )}
        </span>
      </label>

      <FieldError id={errorId} message={error} />
    </div>
  );
}
