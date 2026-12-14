import { PinIcon } from '../../../components/Icons';
import StatusBadge from '../../../components/StatusBadge';
import { formatArea, formatCurrency, formatPhone, formatPricePerM2 } from '../../../utils/format';
import { LOAI_BDS_OPTIONS, getOptionLabel } from '../constants/batDongSanOptions';
import ThuocDuAn from './ThuocDuAn';
import styles from './BatDongSanDetailSummary.module.css';

const EMPTY_VALUE = '—';

function buildOwnerRows(chuSoHuu) {
  if (!chuSoHuu) return [];
  return [
    { id: 'maKh', label: 'Mã KH', value: chuSoHuu.maKh },
    { id: 'hoTen', label: 'Họ tên', value: chuSoHuu.hoTen },
    { id: 'soDienThoai', label: 'Số điện thoại', value: formatPhone(chuSoHuu.soDienThoai) },
  ].filter((row) => row.value);
}

export default function BatDongSanDetailSummary({ batDongSan }) {
  const loaiLabel = getOptionLabel(LOAI_BDS_OPTIONS, batDongSan.loaiBds);
  const metaText = [batDongSan.maBds, loaiLabel].filter(Boolean).join(' · ');
  const specsText = [formatPricePerM2(batDongSan.giaM2), formatArea(batDongSan.dienTich)]
    .filter(Boolean)
    .join(' · ');
  const ownerRows = buildOwnerRows(batDongSan.chuSoHuu);

  return (
    <section className={styles.card} aria-label="Tóm tắt bất động sản">
      <div className={styles.top}>
        <StatusBadge tinhTrang={batDongSan.tinhTrang} />
        {metaText && <span className={styles.meta}>{metaText}</span>}
      </div>

      <div className={styles.priceGroup}>
        <p className={styles.price}>{formatCurrency(batDongSan.gia) || EMPTY_VALUE}</p>
        {specsText && <p className={styles.specs}>{specsText}</p>}
      </div>

      <p className={styles.address}>
        <PinIcon size={16} className={styles.pin} />
        <span>{batDongSan.diaChi || EMPTY_VALUE}</span>
      </p>

      <ThuocDuAn batDongSan={batDongSan} />

      {ownerRows.length > 0 && (
        <div className={styles.ownerSection}>
          <h3 className={styles.ownerHeading}>Thông tin chủ sở hữu</h3>
          <dl className={styles.ownerList}>
            {ownerRows.map((row) => (
              <div key={row.id} className={styles.ownerRow}>
                <dt className={styles.ownerLabel}>{row.label}</dt>
                <dd className={styles.ownerValue}>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
