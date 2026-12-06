import FieldError from '../../../components/FieldError';

export default function NhanVienTextField({
  name,
  label,
  value,
  error = '',
  styles,
  type = 'text',
  maxLength = undefined,
  placeholder = '',
  fieldClassName = '',
  inputClassName = '',
  onChange,
  onBlur,
}) {
  const inputId = `field-${name}`;
  const errorId = `error-${name}`;
  const isInvalid = Boolean(error);

  return (
    <div className={`${styles.field} ${fieldClassName}`}>
      <label htmlFor={inputId} className={styles.label}>
        <span className={styles.labelRow}>
          <span>
            {label} <span className={styles.requiredMark}>*</span>
          </span>
        </span>
        <span className={styles.inputWrapper}>
          <input
            id={inputId}
            name={name}
            type={type}
            maxLength={maxLength}
            className={`${styles.input} ${inputClassName} ${isInvalid ? styles.inputError : ''}`}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            onBlur={() => onBlur(name)}
            aria-invalid={isInvalid}
            aria-describedby={isInvalid ? errorId : undefined}
          />
        </span>
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
