import Icon from './Icon';
import styles from './FieldError.module.css';

export default function FieldError({ id, message = '' }) {
  return (
    <div className={styles.slot}>
      {message && (
        <p id={id} className={styles.error} role="alert">
          <span className={styles.icon}>
            <Icon name="warning" size={16} />
          </span>
          <span className={styles.text}>{message}</span>
        </p>
      )}
    </div>
  );
}
