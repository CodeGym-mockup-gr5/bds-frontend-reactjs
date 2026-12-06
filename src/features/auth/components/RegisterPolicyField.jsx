import { useId } from 'react';
import { Link } from 'react-router-dom';
import FieldError from '../../../components/FieldError';
import styles from './RegisterForm.module.css';

export default function RegisterPolicyField({ checked, error = '', disabled = false, onChange }) {
  const checkboxId = useId();
  const errorId = useId();
  const isInvalid = Boolean(error);

  return (
    <div className={styles.policyGroup}>
      <label htmlFor={checkboxId} className={styles.policyLabel}>
        <input
          id={checkboxId}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? errorId : undefined}
          className={`${styles.checkboxInput} ${isInvalid ? styles.checkboxError : ''}`}
        />
        <span>
          Tôi đồng ý với{' '}
          <Link
            to="/chinh-sach-bao-mat"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.policyLink}
          >
            Chính sách bảo mật
          </Link>{' '}
          và{' '}
          <Link
            to="/dieu-khoan"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.policyLink}
          >
            Điều khoản thỏa thuận
          </Link>{' '}
          của REALIA.
          <span className={styles.requiredMark} aria-hidden="true">
            {' '}
            *
          </span>
        </span>
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
