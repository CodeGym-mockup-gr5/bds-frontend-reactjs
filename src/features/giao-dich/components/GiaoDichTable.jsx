import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../../../utils/format';
import { EMPTY_VALUE, giaoDichDetailPath } from '../constants/giaoDichOptions';
import { formatMaVaTen, formatTyLeHoaHong } from '../utils/giaoDichFormat';
import GiaoDichStatusBadge from './GiaoDichStatusBadge';
import styles from './GiaoDichTable.module.css';

/*
 * SRS 5.8.1: Mã NVGD, Bên mua, Bên bán and Bất động sản link to their information pages.
 * Only the property detail page exists so far; the other links are added when those pages are built.
 * A null object means the record was soft-deleted, so the cell shows a dash.
 */
const LINK_TARGETS = {
  nhanVien: null,
  khachHang: null,
  batDongSan: (bds) => `/bat-dong-san/${bds.id}`,
};

function LinkCell({ value, label, title, buildTo }) {
  if (!value) {
    return <span className={styles.muted}>{EMPTY_VALUE}</span>;
  }
  if (!buildTo) {
    return <span title={title}>{label}</span>;
  }
  return (
    <Link className={styles.link} to={buildTo(value)} title={title}>
      {label}
    </Link>
  );
}

export default function GiaoDichTable({ items }) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Mã GD</th>
            <th className={styles.th}>Mô tả</th>
            <th className={styles.th}>Mã NVGD</th>
            <th className={styles.th}>Bên mua</th>
            <th className={styles.th}>Bên bán</th>
            <th className={styles.th}>Bất động sản</th>
            <th className={`${styles.th} ${styles.right}`}>Số tiền</th>
            <th className={styles.th}>Ngày GD</th>
            <th className={`${styles.th} ${styles.right}`}>Tỉ lệ HH</th>
            <th className={styles.th}>Tình trạng</th>
            <th className={styles.th}>
              <span className={styles.srOnly}>Thao tác</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((gd) => (
            <tr key={gd.id} className={styles.tr}>
              <td className={`${styles.td} ${styles.codeCell}`}>{gd.maGd}</td>
              <td className={`${styles.td} ${styles.descCell}`} title={gd.moTa || undefined}>
                {gd.moTa || <span className={styles.muted}>{EMPTY_VALUE}</span>}
              </td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.nhanVien}
                  label={gd.nhanVien?.maNv || EMPTY_VALUE}
                  title={gd.nhanVien?.hoTen}
                  buildTo={LINK_TARGETS.nhanVien}
                />
              </td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.benMua}
                  label={formatMaVaTen(gd.benMua?.maKh, gd.benMua?.hoTen)}
                  buildTo={LINK_TARGETS.khachHang}
                />
              </td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.benBan}
                  label={formatMaVaTen(gd.benBan?.maKh, gd.benBan?.hoTen)}
                  buildTo={LINK_TARGETS.khachHang}
                />
              </td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.batDongSan}
                  label={gd.batDongSan?.maBds || EMPTY_VALUE}
                  buildTo={LINK_TARGETS.batDongSan}
                />
              </td>
              <td className={`${styles.td} ${styles.right}`}>
                {formatCurrency(gd.soTien) || EMPTY_VALUE}
              </td>
              <td className={styles.td}>{formatDate(gd.ngayGd) || EMPTY_VALUE}</td>
              <td className={`${styles.td} ${styles.right}`}>
                {formatTyLeHoaHong(gd.tyLeHoaHong)}
              </td>
              <td className={styles.td}>
                <GiaoDichStatusBadge tinhTrang={gd.tinhTrang} />
              </td>
              <td className={styles.td}>
                {/* SRS 5.8.2 access: Menu -> Giao dịch -> Xem thêm */}
                <Link
                  className={styles.link}
                  to={giaoDichDetailPath(gd.id)}
                  aria-label={`Xem thêm giao dịch ${gd.maGd}`}
                >
                  Xem thêm
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
