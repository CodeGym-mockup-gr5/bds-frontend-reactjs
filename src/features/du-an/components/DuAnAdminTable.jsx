import { useNavigate } from 'react-router-dom';
import TableActionButton from '../../../components/TableActionButton';
import { LOAI_HINH_LABELS } from '../constants/duAnOptions';
import { formatKhoangGiaDuAn } from '../utils/duAnFormat';
import DuAnStatusBadge from './DuAnStatusBadge';
import tableStyles from '../../bieu-mau/components/BieuMauTable.module.css';
import styles from './DuAnAdminTable.module.css';

export default function DuAnAdminTable({
  items,
  noiBatIds,
  isUpdating = false,
  footer,
  onEdit,
  onDelete,
}) {
  const navigate = useNavigate();

  return (
    <div className={tableStyles.card} aria-busy={isUpdating}>
      <div className={tableStyles.scroller}>
        <table className={`${tableStyles.table} ${isUpdating ? tableStyles.tableUpdating : ''}`}>
          <thead>
            <tr>
              <th scope="col" className={tableStyles.colCode}>
                Mã
              </th>
              <th scope="col">Tên dự án</th>
              <th scope="col" className={styles.colType}>
                Loại hình
              </th>
              <th scope="col" className={styles.colStatus}>
                Tình trạng
              </th>
              <th scope="col" className={styles.colFeatured}>
                Nổi bật
              </th>
              <th scope="col" className={styles.colPrice}>
                Khoảng giá
              </th>
              <th scope="col" className={styles.colActions}>
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className={`${tableStyles.colCode} ${tableStyles.codeCell}`}>{item.maDuAn}</td>
                <td className={tableStyles.nameCell}>{item.ten}</td>
                <td>{LOAI_HINH_LABELS[item.loaiHinh]}</td>
                <td>
                  <DuAnStatusBadge tinhTrang={item.tinhTrang} />
                </td>
                <td>
                  {noiBatIds.has(item.id) ? (
                    <span className={styles.featured}>Nổi bật</span>
                  ) : (
                    <span className={styles.muted}>—</span>
                  )}
                </td>
                <td>{formatKhoangGiaDuAn(item.giaMin, item.giaMax)}</td>
                <td>
                  <div className={tableStyles.actions}>
                    <TableActionButton
                      icon="eye"
                      label="Xem"
                      ariaLabel={`Xem dự án ${item.ten}`}
                      onClick={() => navigate(`/du-an/${item.id}`)}
                    />
                    <TableActionButton
                      icon="pencil"
                      label="Sửa"
                      ariaLabel={`Sửa dự án ${item.ten}`}
                      onClick={() => onEdit(item)}
                    />
                    <TableActionButton
                      icon="trash"
                      label="Xóa"
                      variant="danger"
                      ariaLabel={`Xóa dự án ${item.ten}`}
                      onClick={() => onDelete(item)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footer}
    </div>
  );
}
