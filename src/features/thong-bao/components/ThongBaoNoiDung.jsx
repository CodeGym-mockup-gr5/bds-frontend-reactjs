import { useMemo } from 'react';
import sanitizeThongBaoHtml from '../utils/thongBaoHtml';
import styles from './ThongBaoNoiDung.module.css';

export default function ThongBaoNoiDung({ noiDung, id = undefined, className = '' }) {
  const html = useMemo(() => sanitizeThongBaoHtml(noiDung), [noiDung]);
  if (!html) return null;

  return (
    <div
      id={id}
      className={className ? `${styles.noiDung} ${className}` : styles.noiDung}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
