import { formatDateTimeSeconds } from '../../../utils/format';
import tableStyles from '../../giao-dich/components/GiaoDichTable.module.css';
import {
  EMPTY_VALUE,
  HANH_DONG_DANGER,
  HANH_DONG_LABELS,
  REQUEST_ID_SHORT_LENGTH,
  VAI_TRO_LABELS,
} from '../constants/nhatKyOptions';
import styles from './NhatKyTable.module.css';

function formatDoiTuong(doiTuong, doiTuongId) {
  if (!doiTuong) {
    return EMPTY_VALUE;
  }
  return doiTuongId ? `${doiTuong} #${doiTuongId}` : doiTuong;
}

function HanhDongBadge({ hanhDong }) {
  const tone = HANH_DONG_DANGER.includes(hanhDong) ? styles.danger : styles.neutral;
  return (
    <span className={`${styles.badge} ${tone}`}>{HANH_DONG_LABELS[hanhDong] || hanhDong}</span>
  );
}

export default function NhatKyTable({ items, isUpdating = false }) {
  const { td } = tableStyles;
  return (
    <div
      className={
        isUpdating
          ? `${tableStyles.tableWrapper} ${tableStyles.updating}`
          : tableStyles.tableWrapper
      }
      aria-busy={isUpdating}
    >
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th className={tableStyles.th}>Thời điểm</th>
            <th className={tableStyles.th}>Tài khoản</th>
            <th className={tableStyles.th}>Vai trò</th>
            <th className={tableStyles.th}>Hành động</th>
            <th className={tableStyles.th}>Đối tượng</th>
            <th className={tableStyles.th}>Mô tả</th>
            <th className={tableStyles.th}>Mã request</th>
          </tr>
        </thead>
        <tbody>
          {items.map((nk) => (
            <tr key={nk.id} className={tableStyles.tr}>
              <td className={td}>{formatDateTimeSeconds(nk.thoiDiem) || EMPTY_VALUE}</td>
              <td className={td}>{nk.tenDangNhap || EMPTY_VALUE}</td>
              <td className={td}>{VAI_TRO_LABELS[nk.vaiTro] || nk.vaiTro || EMPTY_VALUE}</td>
              <td className={td}>
                <HanhDongBadge hanhDong={nk.hanhDong} />
              </td>
              <td className={td}>{formatDoiTuong(nk.doiTuong, nk.doiTuongId)}</td>
              <td className={`${td} ${styles.moTa}`}>{nk.moTa || EMPTY_VALUE}</td>
              <td className={`${td} ${styles.requestId}`} title={nk.requestId || undefined}>
                {nk.requestId ? nk.requestId.slice(0, REQUEST_ID_SHORT_LENGTH) : EMPTY_VALUE}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
