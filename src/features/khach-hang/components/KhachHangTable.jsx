import { formatPhone } from '../../../utils/format';
import { AlertCircleIcon, EditIcon } from './KhachHangIcons';
import styles from './KhachHangTable.module.css';

export default function KhachHangTable({ items, isAdmin = false, onViewDetail, onEdit }) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Mã KH</th>
            <th>Họ và tên</th>
            <th>Loại khách hàng</th>
            <th>Số điện thoại</th>
            <th>Email</th>
            <th className={styles.actionsHeader}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isChoDuyet = item.laKhBan && item.trangThaiDuyet === 'CHO_DUYET';
            const isTuChoi = item.laKhBan && item.trangThaiDuyet === 'TU_CHOI';
            return (
              <tr key={item.id}>
                <td>
                  <button
                    type="button"
                    className={styles.codeLink}
                    onClick={() => onViewDetail(item)}
                  >
                    {item.maKh || `KH${String(item.id).padStart(3, '0')}`}
                  </button>
                </td>
                <td className={styles.nameCell}>{item.hoTen}</td>
                <td>
                  <div className={styles.badgeGroup}>
                    {item.laKhMua && <span className={styles.roleBadge}>Khách mua</span>}
                    {item.laKhBan && <span className={styles.roleBadge}>Khách bán</span>}
                    {isChoDuyet && <span className={styles.pendingBadge}>Chờ duyệt</span>}
                    {isTuChoi && (
                      <span className={styles.rejectedBadge}>
                        <AlertCircleIcon size={12} />
                        <span>Bị từ chối</span>
                      </span>
                    )}
                  </div>
                </td>
                <td className={styles.phoneCell}>
                  {item.soDienThoai ? formatPhone(item.soDienThoai) : '—'}
                </td>
                <td className={styles.emailCell}>{item.email || '—'}</td>
                <td className={styles.actionsCell}>
                  <div className={styles.actionsGroup}>
                    <button
                      type="button"
                      className={styles.detailLink}
                      onClick={() => onViewDetail(item)}
                    >
                      Xem thêm
                    </button>
                    {isAdmin && (
                      <button
                        type="button"
                        className={styles.editButton}
                        onClick={() => onEdit(item)}
                      >
                        <EditIcon size={14} />
                        <span>Sửa</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
