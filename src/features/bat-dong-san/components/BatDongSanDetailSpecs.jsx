import { useId } from 'react';
import { formatDate } from '../../../utils/format';
import { HUONG_OPTIONS, VI_TRI_OPTIONS, getOptionLabel } from '../constants/batDongSanOptions';
import styles from './BatDongSanDetailSpecs.module.css';

function hasValue(value) {
  return typeof value === 'string' ? value.trim() !== '' : Boolean(value);
}

function buildSpecRows(batDongSan) {
  return [
    { id: 'viTri', label: 'Vị trí', value: getOptionLabel(VI_TRI_OPTIONS, batDongSan.viTri) },
    { id: 'huong', label: 'Hướng', value: getOptionLabel(HUONG_OPTIONS, batDongSan.huong) },
    { id: 'phapLy', label: 'Pháp lý', value: batDongSan.phapLy },
    { id: 'ngayDang', label: 'Ngày đăng', value: formatDate(batDongSan.ngayDang) },
    { id: 'ghiChu', label: 'Ghi chú', value: batDongSan.ghiChu, fullWidth: true },
  ].filter((row) => hasValue(row.value));
}

export default function BatDongSanDetailSpecs({ batDongSan }) {
  const headingId = useId();
  const rows = buildSpecRows(batDongSan);

  if (rows.length === 0) {
    return null;
  }

  return (
    <section className={styles.block} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles.title}>
        Thông tin thêm
      </h3>
      <dl className={styles.grid}>
        {rows.map((row) => (
          <div key={row.id} className={`${styles.item} ${row.fullWidth ? styles.fullWidth : ''}`}>
            <dt className={styles.label}>{row.label}</dt>
            <dd className={styles.value}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
