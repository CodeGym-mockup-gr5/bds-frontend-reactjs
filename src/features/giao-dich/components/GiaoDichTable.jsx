import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../../../utils/format';
import { EMPTY_VALUE } from '../constants/giaoDichOptions';
import { formatMaVaTen } from '../utils/giaoDichFormat';
import { EyeIcon, TrashIcon } from './GiaoDichIcons';
import GiaoDichStatusBadge from './GiaoDichStatusBadge';
import styles from './GiaoDichTable.module.css';

/*
 * SRS 5.8.1 and the Sprint 2 Figma frame: Bên mua, Bên bán and BĐS link to their information pages.
 * There is no employee detail page yet, so Nhân viên shows the code with the name as a tooltip.
 * The commission rate is only shown on the detail page. A null object means the record was
 * soft-deleted, so the cell shows a dash.
 */
const buildKhachHangLink = (khachHang) => `/admin/khach-hang/${khachHang.id}`;
const buildBatDongSanLink = (bds) => `/bat-dong-san/${bds.id}`;

function LinkCell({ value, label, title = undefined, buildTo = null, isCode = false }) {
  if (!value) {
    return <span className={styles.muted}>{EMPTY_VALUE}</span>;
  }
  if (!buildTo) {
    return <span title={title}>{label}</span>;
  }
  return (
    <Link
      className={isCode ? `${styles.link} ${styles.codeLink}` : styles.link}
      to={buildTo(value)}
      title={title}
    >
      {label}
    </Link>
  );
}

export default function GiaoDichTable({
  items,
  onView = null,
  onDelete = null,
  isUpdating = false,
}) {
  return (
    <div
      className={isUpdating ? `${styles.tableWrapper} ${styles.updating}` : styles.tableWrapper}
      aria-busy={isUpdating}
    >
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Mã GD</th>
            <th className={styles.th}>Nhân viên</th>
            <th className={styles.th}>Bên mua</th>
            <th className={styles.th}>Bên bán</th>
            <th className={styles.th}>BĐS</th>
            <th className={styles.th}>Số tiền</th>
            <th className={styles.th}>Ngày GD</th>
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
                  isCode
                />
              </td>
              <td className={styles.td}>{formatCurrency(gd.soTien) || EMPTY_VALUE}</td>
              <td className={styles.td}>{formatDate(gd.ngayGd) || EMPTY_VALUE}</td>
              <td className={styles.td}>
                <GiaoDichStatusBadge tinhTrang={gd.tinhTrang} />
              </td>
              <td className={styles.td}>
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.iconButton}
                    onClick={() => onView?.(gd)}
                    disabled={!onView}
                    aria-label={`Xem chi tiết giao dịch ${gd.maGd}`}
                    title="Xem chi tiết"
                  >
                    <EyeIcon />
                  </button>
                  {gd.coTheXoa && (
                    <button
                      type="button"
                      className={`${styles.iconButton} ${styles.danger}`}
                      onClick={() => onDelete?.(gd)}
                      disabled={!onDelete}
                      aria-label={`Xóa giao dịch ${gd.maGd}`}
                      title="Xóa"
                    >
                      <TrashIcon />
                    </button>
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
