import Icon from '../../../components/Icon';
import {
  formatDienTichRange,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatLoaiBds,
  formatViTri,
} from '../utils/nhuCauFormat';
import styles from './GoiYBdsSummary.module.css';

function buildRows(nhuCau) {
  if (!nhuCau) return [];
  return [
    { key: 'loaiBds', label: 'Loại bất động sản', value: formatLoaiBds(nhuCau.loaiBds) },
    { key: 'viTri', label: 'Vị trí', value: formatViTri(nhuCau.viTri) },
    {
      key: 'dienTich',
      label: 'Diện tích',
      value: formatDienTichRange(nhuCau.dienTichMin, nhuCau.dienTichMax),
    },
    {
      key: 'gia',
      label: 'Khoảng giá',
      value: formatKhoangGia(nhuCau.giaMin, nhuCau.giaMax),
      title: formatKhoangGiaDayDu(nhuCau.giaMin, nhuCau.giaMax),
    },
  ];
}

export default function GoiYBdsSummary({ titleId, nhuCauId, nhuCau, onBack }) {
  const maNcDisplay = nhuCau?.maNc || `#${nhuCauId}`;
  const rows = buildRows(nhuCau);

  return (
    <header className={styles.header}>
      <button type="button" className={styles.backButton} onClick={onBack}>
        <Icon name="back" />
        Trở về
      </button>
      <div className={styles.heading}>
        <h1 id={titleId} className={styles.title}>
          Bất động sản phù hợp
        </h1>
        <p className={styles.description}>
          {`Các bất động sản có sẵn phù hợp với nhu cầu ${maNcDisplay}.`}
        </p>
      </div>
      <dl className={styles.summary} aria-label="Thông tin nhu cầu">
        <div className={styles.detail}>
          <dt className={styles.term}>Mã nhu cầu</dt>
          <dd className={`${styles.value} ${styles.code}`}>{maNcDisplay}</dd>
        </div>
        {rows.map((row) => (
          <div key={row.key} className={styles.detail}>
            <dt className={styles.term}>{row.label}</dt>
            <dd className={styles.value} title={row.title}>
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
