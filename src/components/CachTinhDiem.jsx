import { useId, useState } from 'react';
import styles from './CachTinhDiem.module.css';

const QUY_TAC = [
  {
    id: 'chung',
    tieuDe: 'Nguyên tắc chung',
    noiDung:
      'Chỉ xét BĐS cùng loại, đang có sẵn. Tổng 100 điểm, hiện các BĐS từ 60 điểm, ' +
      'tối đa 10 BĐS, điểm cao trước.',
  },
  {
    id: 'gia',
    tieuDe: 'Giá (40 điểm)',
    noiDung:
      'Trong ngân sách: 40. Rẻ hơn cứ 5% trừ 1 điểm, thấp nhất 30. Đắt hơn giảm dần, ' +
      'quá 15% không gợi ý. Chưa nhập ngân sách: 30.',
  },
  {
    id: 'dien-tich',
    tieuDe: 'Diện tích (35 điểm)',
    noiDung: 'Trong khoảng mong muốn: 35. Lệch giảm dần, quá 20% không gợi ý.',
  },
  {
    id: 'vi-tri',
    tieuDe: 'Vị trí (25 điểm)',
    noiDung: 'Cùng vị trí: 25. Khác vị trí: 0.',
  },
];

export default function CachTinhDiem({ className = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();

  return (
    <section className={`${styles.box} ${className}`.trim()}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>Cách tính điểm phù hợp</span>
        <span className={styles.arrow} aria-hidden="true">
          {isOpen ? '▲' : '▼'}
        </span>
      </button>
      {isOpen && (
        <ul id={contentId} className={styles.list}>
          {QUY_TAC.map((quyTac) => (
            <li key={quyTac.id} className={styles.item}>
              <span className={styles.itemTitle}>{quyTac.tieuDe}</span>
              <span>{quyTac.noiDung}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
