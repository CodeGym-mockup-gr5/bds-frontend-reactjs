import TableActionButton from '../../../components/TableActionButton';
import { formatPhone } from '../../../utils/format';
import { CHUC_VU_LABEL_MAP } from '../constants/nhanVienConstants';
import styles from './NhanVienTable.module.css';

export default function NhanVienTable({ items, onEdit, onDelete }) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Mã NV</th>
            <th className={styles.th}>Họ tên</th>
            <th className={styles.th}>Chức vụ</th>
            <th className={styles.th}>SĐT</th>
            <th className={styles.th}>Email</th>
            <th className={styles.th}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {items.map((nv) => {
            const chucVuText = CHUC_VU_LABEL_MAP[nv.chucVu] || nv.chucVu || '';
            const formattedPhone = formatPhone(nv.soDienThoai) || nv.soDienThoai || '';

            return (
              <tr key={nv.id} className={styles.tr}>
                <td className={`${styles.td} ${styles.codeCell}`}>{nv.maNv}</td>
                <td className={`${styles.td} ${styles.nameCell}`}>{nv.hoTen}</td>
                <td className={styles.td}>
                  <span className={styles.badge}>{chucVuText}</span>
                </td>
                <td className={styles.td}>{formattedPhone}</td>
                <td className={styles.td}>{nv.email}</td>
                <td className={styles.td}>
                  <div className={styles.actions}>
                    <TableActionButton
                      icon="pencil"
                      label="Sửa"
                      onClick={() => onEdit?.(nv)}
                      disabled={!onEdit}
                      ariaLabel={`Sửa nhân viên ${nv.hoTen}`}
                    />
                    <TableActionButton
                      icon="trash"
                      label="Xóa"
                      variant="danger"
                      onClick={() => onDelete?.(nv)}
                      disabled={!onDelete}
                      ariaLabel={`Xóa nhân viên ${nv.hoTen}`}
                    />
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
