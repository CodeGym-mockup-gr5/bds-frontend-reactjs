import StatusBadge from '../../../components/StatusBadge';
import TableActionButton from '../../../components/TableActionButton';
import { formatArea, formatCurrency } from '../../../utils/format';
import { getOptionLabel, LOAI_BDS_OPTIONS } from '../constants/batDongSanOptions';
import styles from './QuanLyBdsTable.module.css';

const EMPTY_VALUE = '—';

export default function QuanLyBdsTable({
  items,
  canDelete = false,
  isUpdating = false,
  onViewDetail,
  onDelete = undefined,
  footer = null,
}) {
  return (
    <div className={styles.card} aria-busy={isUpdating}>
      <div className={styles.scroller}>
        <table className={`${styles.table} ${isUpdating ? styles.tableUpdating : ''}`}>
          <thead>
            <tr>
              <th scope="col">Mã BĐS</th>
              <th scope="col">Mã KH</th>
              <th scope="col">Loại BĐS</th>
              <th scope="col" className={styles.numberCol}>
                Diện tích
              </th>
              <th scope="col" className={styles.numberCol}>
                Giá
              </th>
              <th scope="col">Tình trạng</th>
              <th scope="col" className={styles.actionsCol}>
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className={styles.codeCell}>{item.maBds}</td>
                <td className={styles.customerCell}>{item.maKh || EMPTY_VALUE}</td>
                <td className={styles.textCell}>
                  {getOptionLabel(LOAI_BDS_OPTIONS, item.loaiBds) || EMPTY_VALUE}
                </td>
                <td className={styles.numberCell}>{formatArea(item.dienTich) || EMPTY_VALUE}</td>
                <td className={styles.numberCell}>{formatCurrency(item.gia) || EMPTY_VALUE}</td>
                <td className={styles.statusCell}>
                  <StatusBadge tinhTrang={item.tinhTrang} />
                </td>
                <td>
                  <div className={styles.actions}>
                    <TableActionButton
                      icon="file"
                      label="Xem chi tiết"
                      ariaLabel={`Xem chi tiết bất động sản ${item.maBds}`}
                      onClick={() => onViewDetail(item)}
                    />
                    {canDelete && item.tinhTrang !== 'DA_BAN' && (
                      <TableActionButton
                        icon="trash"
                        label="Xóa"
                        variant="danger"
                        ariaLabel={`Xóa bất động sản ${item.maBds}`}
                        onClick={() => onDelete?.(item)}
                      />
                    )}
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
