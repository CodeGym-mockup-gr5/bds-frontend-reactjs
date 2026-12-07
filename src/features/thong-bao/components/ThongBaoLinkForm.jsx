import { useId, useState } from 'react';
import FieldError from '../../../components/FieldError';
import styles from './ThongBaoEditor.module.css';

const ALLOWED_LINK = /^(?:https?:\/\/[^\s]+|mailto:[^\s]+)$/i;
const HAS_SCHEME = /^[a-z][a-z0-9+.-]*:/i;
const MSG_LINK_KHONG_HOP_LE = 'Link chỉ hỗ trợ http, https hoặc mailto';

export function normalizeLink(value) {
  const text = value.trim();
  if (!text) return '';
  return HAS_SCHEME.test(text) ? text : `https://${text}`;
}

export default function ThongBaoLinkForm({ initialHref, onApply, onCancel }) {
  const inputId = useId();
  const labelId = `${inputId}-label`;
  const errorId = `${inputId}-error`;
  const [href, setHref] = useState(initialHref);
  const [error, setError] = useState('');

  const apply = () => {
    const url = normalizeLink(href);
    if (url && !ALLOWED_LINK.test(url)) {
      setError(MSG_LINK_KHONG_HOP_LE);
      return;
    }
    onApply(url);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      apply();
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onCancel();
    }
  };

  return (
    <div className={styles.linkForm}>
      <span id={labelId} className={styles.linkLabel}>
        Địa chỉ link
      </span>
      <div className={styles.linkRow}>
        <input
          id={inputId}
          type="url"
          aria-labelledby={labelId}
          className={error ? `${styles.linkInput} ${styles.linkInputInvalid}` : styles.linkInput}
          value={href}
          placeholder="https://..."
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setHref(event.target.value);
            if (error) setError('');
          }}
          onKeyDown={handleKeyDown}
        />
        <button type="button" className={styles.linkApply} onClick={apply}>
          Áp dụng
        </button>
        <button type="button" className={styles.linkCancel} onClick={onCancel}>
          Hủy
        </button>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
