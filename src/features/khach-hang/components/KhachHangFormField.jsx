import { useId } from 'react';
import { AlertCircleIcon } from './KhachHangIcons';
import styles from './SuaKhachHangForm.module.css';

export default function KhachHangFormField({
  label,
  name,
  type = 'text',
  value,
  placeholder = '',
  required = false,
  maxLength = undefined,
  disabled = false,
  error = '',
  showErrorIcon = true,
  fullWidth = false,
  helperText = '',
  onChange,
  onBlur,
}) {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  const hasError = Boolean(error);

  return (
    <div className={`${styles.field} ${fullWidth ? styles.colFull : ''}`}>
      <label htmlFor={fieldId} className={styles.labelBlock}>
        <span className={styles.labelRow}>
          <span className={styles.labelText}>
            {label}
            {required && (
              <span className={styles.requiredMark} aria-hidden="true">
                {' *'}
              </span>
            )}
          </span>
          {hasError && (
            <span id={errorId} className={styles.errorCaption} role="alert">
              {error}
            </span>
          )}
        </span>
        <span className={styles.inputWrapper}>
          <input
            id={fieldId}
            name={name}
            type={type}
            value={value}
            placeholder={placeholder}
            maxLength={maxLength}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            onChange={(event) => onChange(name, event.target.value)}
            onBlur={(event) => onBlur(name, event.target.value)}
            className={`${styles.input} ${hasError ? styles.inputError : ''} ${
              hasError && showErrorIcon ? styles.inputWithIcon : ''
            }`}
          />
          {hasError && showErrorIcon && (
            <span className={styles.inputErrorIcon} aria-hidden="true">
              <AlertCircleIcon size={16} />
            </span>
          )}
        </span>
      </label>
      {helperText && <p className={styles.helperText}>{helperText}</p>}
    </div>
  );
}
