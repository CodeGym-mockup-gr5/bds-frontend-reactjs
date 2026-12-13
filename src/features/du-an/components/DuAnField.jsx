import { createElement, useId } from 'react';
import FieldError from '../../../components/FieldError';
import fieldStyles from '../../thong-bao/components/FormField.module.css';
import styles from './DuAnForm.module.css';

export default function DuAnField({
  label,
  name,
  form,
  as = 'input',
  type = 'text',
  options = [],
  required = false,
  disabled = false,
  placeholder = undefined,
  maxLength = undefined,
  inputMode = undefined,
  className = '',
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const error = form.errors[name];
  const value = form.values[name];
  const baseClass = as === 'textarea' ? fieldStyles.textarea : fieldStyles.input;
  const controlClass = error ? `${baseClass} ${fieldStyles.invalid}` : baseClass;
  const selectOptions =
    as === 'select'
      ? [
          <option key="" value="">
            {`Chọn ${label.toLowerCase()}`}
          </option>,
          ...options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          )),
        ]
      : [];
  const control = createElement(
    as,
    {
      id,
      name,
      value,
      disabled,
      className: controlClass,
      type: as === 'input' ? type : undefined,
      rows: as === 'textarea' ? 4 : undefined,
      placeholder,
      maxLength,
      inputMode,
      'aria-required': required || undefined,
      'aria-invalid': error ? 'true' : undefined,
      'aria-describedby': error ? errorId : undefined,
      onChange: (event) => form.changeField(name, event.target.value),
      onBlur: () => form.blurField(name),
    },
    ...selectOptions,
  );

  return (
    <div className={`${fieldStyles.field} ${className}`.trim()}>
      <label htmlFor={id} className={fieldStyles.label}>
        {label}
        {required && (
          <span className={fieldStyles.required} aria-hidden="true">
            {' *'}
          </span>
        )}
      </label>
      {control}
      {maxLength && as === 'textarea' && (
        <span className={styles.counter}>{`${value.length}/${maxLength}`}</span>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
