import { Link } from 'react-router-dom';
import TableActionButton from '../../../components/TableActionButton';
import { formatCurrency, formatDate } from '../../../utils/format';
import { EMPTY_VALUE } from '../constants/giaoDichOptions';
import { formatMaVaTen, formatTyLeHoaHong } from '../utils/giaoDichFormat';
import GiaoDichStatusBadge from './GiaoDichStatusBadge';
import styles from './GiaoDichTable.module.css';

/*
 * SRS 5.8.1: Bên mua, Bên bán and Bất động sản link to their information pages.
 * There is no employee detail page yet, so Mã NVGD shows the code with the name as a tooltip.
 * A null object means the record was soft-deleted, so the cell shows a dash.
 */
const buildKhachHangLink = (khachHang) => `/admin/khach-hang/${khachHang.id}`;
const buildBatDongSanLink = (bds) => `/bat-dong-san/${bds.id}`;

function LinkCell({ value, label, title = undefined, buildTo = null }) {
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

export default function GiaoDichTable({ items, onView = null, onDelete = null }) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Mã GD</th>
            <th className={styles.th}>Mã NVGD</th>
            <th className={styles.th}>Bên mua</th>
            <th className={styles.th}>Bên bán</th>
            <th className={styles.th}>BĐS</th>
            <th className={`${styles.th} ${styles.right}`}>Số tiền</th>
            <th className={styles.th}>Ngày GD</th>
            <th className={`${styles.th} ${styles.right}`}>Tỉ lệ HH</th>
            <th className={styles.th}>Tình trạng</th>
            <th className={styles.th}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {items.map((gd) => (
            <tr key={gd.id} className={styles.tr}>
              <td className={`${styles.td} ${styles.codeCell}`}>{gd.maGd}</td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.nhanVien}
                  label={gd.nhanVien?.maNv || EMPTY_VALUE}
                  title={gd.nhanVien?.hoTen}
                />
              </td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.benMua}
                  label={formatMaVaTen(gd.benMua?.maKh, gd.benMua?.hoTen)}
                  buildTo={buildKhachHangLink}
                />
              </td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.benBan}
                  label={formatMaVaTen(gd.benBan?.maKh, gd.benBan?.hoTen)}
                  buildTo={buildKhachHangLink}
                />
              </td>
              <td className={styles.td}>
                <LinkCell
                  value={gd.batDongSan}
                  label={gd.batDongSan?.maBds || EMPTY_VALUE}
                  buildTo={buildBatDongSanLink}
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
                <div className={styles.actions}>
                  <TableActionButton
                    icon="file"
                    label="Chi tiết"
                    onClick={() => onView?.(gd)}
                    disabled={!onView}
                    ariaLabel={`Xem chi tiết giao dịch ${gd.maGd}`}
                  />
                  {gd.coTheXoa && (
                    <TableActionButton
                      icon="trash"
                      label="Xóa"
                      variant="danger"
                      onClick={() => onDelete?.(gd)}
                      disabled={!onDelete}
                      ariaLabel={`Xóa giao dịch ${gd.maGd}`}
                    />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
