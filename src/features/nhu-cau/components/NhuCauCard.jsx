import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import {
  formatDienTichRange,
  formatGhiChu,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatLoaiBds,
  formatViTri,
} from '../utils/nhuCauFormat';
import { EMPTY_TEXT, TRANG_THAI_NHU_CAU } from '../constants/nhuCauOptions';
import NhuCauStatusBadge from './NhuCauStatusBadge';
import styles from './NhuCauCard.module.css';

export default function NhuCauCard({ nhuCau, onResend, onDelete }) {
  const ghiChu = formatGhiChu(nhuCau.ghiChu);
  const hasGhiChu = ghiChu !== EMPTY_TEXT;
  const isTuChoi = nhuCau.trangThai === TRANG_THAI_NHU_CAU.TU_CHOI;
  const isDaDuyet = nhuCau.trangThai === TRANG_THAI_NHU_CAU.DA_DUYET;
  const lyDo = typeof nhuCau.lyDoTuChoi === 'string' ? nhuCau.lyDoTuChoi.trim() : '';
  const maNc = nhuCau.maNc || '';
  const rows = [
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

  return (
    <article className={styles.card} aria-label={`Nhu cầu ${maNc}`.trim()}>
      <header className={styles.header}>
        <h2 className={styles.code}>{maNc || 'Chưa có mã'}</h2>
        <NhuCauStatusBadge trangThai={nhuCau.trangThai} />
      </header>
      <dl className={styles.details}>
        {rows.map((row) => (
          <div key={row.key} className={styles.detail}>
            <dt className={styles.term}>{row.label}</dt>
            <dd className={styles.value} title={row.title}>
              {row.value}
            </dd>
          </div>
        ))}
        <div className={`${styles.detail} ${styles.detailWide}`}>
          <dt className={styles.term}>Ghi chú</dt>
          <dd className={hasGhiChu ? styles.value : `${styles.value} ${styles.valueMuted}`}>
            {ghiChu}
          </dd>
        </div>
      </dl>
      {isTuChoi && lyDo && (
        <p className={styles.reason}>
          <span className={styles.reasonLabel}>Lý do từ chối:</span> {lyDo}
        </p>
      )}
      <div className={styles.actions}>
        {isDaDuyet && (
          <Link
            to={`/nhu-cau-cua-toi/${nhuCau.id}/goi-y`}
            state={{ nhuCau }}
            className={styles.resendButton}
            aria-label={`Xem bất động sản phù hợp với nhu cầu ${maNc}`.trim()}
          >
            <Icon name="search" />
            Xem BĐS phù hợp
          </Link>
        )}
        {isTuChoi && (
          <button
            type="button"
            className={styles.resendButton}
            onClick={() => onResend(nhuCau)}
            aria-label={`Sửa và gửi lại nhu cầu ${maNc}`.trim()}
          >
            <Icon name="pencil" />
            Sửa và gửi lại
          </button>
        )}
        <button
          type="button"
          className={styles.deleteButton}
          onClick={() => onDelete(nhuCau)}
          aria-label={`Xóa nhu cầu ${maNc}`.trim()}
        >
          <Icon name="trash" />
          Xóa
        </button>
      </div>
    </article>
  );
}
