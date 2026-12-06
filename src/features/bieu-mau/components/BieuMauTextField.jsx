import { useId } from 'react';
import Icon from '../../../components/Icon';
import styles from './BieuMauField.module.css';

export default function BieuMauTextField({
  label,
  name,
  form,
  required = false,
  multiline = false,
  disabled = false,
  placeholder = undefined,
  maxLength = undefined,
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const error = form.errors[name];
  const baseClass = multiline ? styles.textarea : styles.input;
  const className = error ? `${baseClass} ${styles.invalid}` : baseClass;
  const handleChange = (event) => form.changeField(name, event.target.value);
  const handleBlur = () => form.blurField(name);
  const ariaRequired = required ? 'true' : undefined;
  const ariaInvalid = error ? 'true' : undefined;
  const ariaDescribedBy = error ? errorId : undefined;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && (
          <span className={styles.required} aria-hidden="true">
            {' *'}
          </span>
        )}
      </label>
      {multiline ? (
        <textarea
          rows={5}
          id={id}
          name={name}
          className={className}
          value={form.values[name]}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          aria-required={ariaRequired}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      ) : (
        <input
          type="text"
          id={id}
          name={name}
          className={className}
          value={form.values[name]}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          aria-required={ariaRequired}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      )}
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          <Icon name="warning" size={16} />
          {error}
        </p>
      )}
    </div>
  );
}
