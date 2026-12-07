import { useId } from 'react';
import FieldError from '../../../components/FieldError';
import { ChevronDownIcon } from '../../../components/Icons';
import styles from './QuanLyBdsFilterCard.module.css';

export function FilterInput({
  name,
  label,
  value,
  error = '',
  placeholder = '',
  inputMode = 'text',
  onChange,
  onBlur,
}) {
  const inputId = useId();
  const errorId = useId();

  return (
    <div className={styles.field}>
      <label htmlFor={inputId} className={styles.fieldLabel}>
        <span className={styles.label}>{label}</span>
        <input
          id={inputId}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          onBlur={() => onBlur(name)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function FilterSelect({ name, label, value, options, allLabel, onChange }) {
  const selectId = useId();

  return (
    <div className={styles.field}>
      <label htmlFor={selectId} className={styles.fieldLabel}>
        <span className={styles.label}>{label}</span>
        <span className={styles.selectWrap}>
          <select
            id={selectId}
            className={`${styles.input} ${styles.select}`}
            value={value}
            onChange={(event) => onChange(name, event.target.value)}
          >
            <option value="">{allLabel}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon size={16} className={styles.selectIcon} />
        </span>
      </label>
      <FieldError />
    </div>
  );
}
