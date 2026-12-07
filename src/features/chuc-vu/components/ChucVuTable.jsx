import Icon from '../../../components/Icon';
import { formatNumber } from '../../../utils/format';
import styles from './ChucVuTable.module.css';

export default function ChucVuTable({ items, isUpdating = false, onEdit, onDelete }) {
  return (
    <div className={styles.card} aria-busy={isUpdating}>
      <div className={styles.scroller}>
        <table className={`${styles.table} ${isUpdating ? styles.tableUpdating : ''}`}>
          <thead>
            <tr>
              <th scope="col" className={styles.colCode}>
                Mã
              </th>
              <th scope="col">Tên chức vụ</th>
              <th scope="col" className={styles.colCount}>
                Số nhân viên
              </th>
              <th scope="col" className={styles.colActions}>
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className={styles.codeCell}>{item.ma}</td>
                <td className={styles.nameCell}>{item.ten}</td>
                <td className={styles.countCell}>{formatNumber(item.soNhanVien ?? 0)}</td>
                <td>
                  <div className={styles.actions}>
                    <button
                      type="button"
                      className={styles.actionButton}
                      onClick={() => onEdit(item)}
                      aria-label={`Sửa chức vụ ${item.ten}`}
                    >
                      <Icon name="pencil" />
                      Sửa
                    </button>
                    <button
                      type="button"
                      className={`${styles.actionButton} ${styles.danger}`}
                      onClick={() => onDelete(item)}
                      aria-label={`Xóa chức vụ ${item.ten}`}
                    >
                      <Icon name="trash" />
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.footer}>
        <p className={styles.summary} role="status">
          {`Tổng số: ${formatNumber(items.length)} chức vụ`}
        </p>
      </div>
    </div>
  );
}
