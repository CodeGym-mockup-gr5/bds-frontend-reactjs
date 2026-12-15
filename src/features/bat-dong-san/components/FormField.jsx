import SharedFieldError from '../../../components/FieldError';
import styles from './DangTinForm.module.css';

export function getDescribedBy(id, error, hint) {
  if (error) return `${id}-error`;
  return hint ? `${id}-hint` : undefined;
}

export function FieldError({ id, message }) {
  return <SharedFieldError id={id} message={message} />;
}

export default function FormField({
  id,
  label,
  required = false,
  hint = '',
  error = '',
  counter = '',
  children,
}) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.labelBlock}>
        <span className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              {' *'}
            </span>
          )}
        </span>
        {children}
      </label>
      <div className={styles.metaRow}>
        {!error && hint ? (
          <span id={`${id}-hint`} className={styles.hint}>
            {hint}
          </span>
        ) : (
          <SharedFieldError id={`${id}-error`} message={error} />
        )}
        {counter && <span className={styles.counter}>{counter}</span>}
      </div>
    </div>
  );
}
