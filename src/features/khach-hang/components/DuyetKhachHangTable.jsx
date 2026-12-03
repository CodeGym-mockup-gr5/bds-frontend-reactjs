import { formatPhone } from '../../../utils/format';
import { CheckIcon, XIcon } from './KhachHangIcons';
import styles from './DuyetKhachHangTable.module.css';

export default function DuyetKhachHangTable({ items, onViewDetail, onApprove, onReject }) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Mã KH</th>
            <th>Họ và tên</th>
            <th>Số CCCD</th>
            <th>Số điện thoại</th>
            <th>Email</th>
            <th className={styles.actionsHeader}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const maKh = item.maKh || `KH${String(item.id).padStart(3, '0')}`;
            return (
              <tr key={item.id}>
                <td>
                  <button
                    type="button"
                    className={styles.codeLink}
                    onClick={() => onViewDetail(item)}
                  >
                    {maKh}
                  </button>
                </td>
                <td>
                  <button
                    type="button"
                    className={styles.nameLink}
                    onClick={() => onViewDetail(item)}
                  >
                    {item.hoTen}
                  </button>
                </td>
                <td className={styles.cccdCell}>{item.soCccd || '—'}</td>
                <td className={styles.phoneCell}>
                  {item.soDienThoai ? formatPhone(item.soDienThoai) : '—'}
                </td>
                <td className={styles.emailCell}>{item.email || '—'}</td>
                <td className={styles.actionsCell}>
                  <div className={styles.actionGroup}>
                    <button
                      type="button"
                      className={styles.rejectButton}
                      onClick={() => onReject(item)}
                    >
                      <XIcon size={14} />
                      <span>Từ chối</span>
                    </button>
                    <button
                      type="button"
                      className={styles.approveButton}
                      onClick={() => onApprove(item)}
                    >
                      <CheckIcon size={14} />
                      <span>Duyệt</span>
                    </button>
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
