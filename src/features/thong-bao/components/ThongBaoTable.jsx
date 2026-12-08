import { useEffect, useRef } from 'react';
import TableActionButton from '../../../components/TableActionButton';
import { formatDate } from '../../../utils/format';
import { toPlainText } from '../utils/thongBaoHtml';
import styles from './ThongBaoTable.module.css';

function SelectAllCheckbox({ checkedCount, total, disabled, onChange }) {
  const ref = useRef(null);
  const isAll = total > 0 && checkedCount === total;

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = checkedCount > 0 && !isAll;
  }, [checkedCount, isAll]);

  return (
    <input
      ref={ref}
      type="checkbox"
      className={styles.checkbox}
      checked={isAll}
      disabled={disabled}
      onChange={onChange}
      aria-label="Chọn tất cả thông báo trong trang"
    />
  );
}

export default function ThongBaoTable({
  items,
  selectedIds = [],
  isUpdating = false,
  footer = null,
  onToggleOne = undefined,
  onToggleAll = undefined,
  onEdit = undefined,
  onDelete = undefined,
}) {
  const checkedCount = items.filter((item) => selectedIds.includes(item.id)).length;
  const isSelectable = Boolean(onToggleOne && onToggleAll);
  const hasActions = Boolean(onEdit || onDelete);

  return (
    <div className={styles.card} aria-busy={isUpdating}>
      <div className={styles.scroller}>
        <table className={`${styles.table} ${isUpdating ? styles.tableUpdating : ''}`}>
          <thead>
            <tr>
              {isSelectable && (
                <th scope="col" className={styles.colCheck}>
                  <SelectAllCheckbox
                    checkedCount={checkedCount}
                    total={items.length}
                    disabled={isUpdating}
                    onChange={onToggleAll}
                  />
                </th>
              )}
              <th scope="col" className={styles.colDate}>
                Ngày
              </th>
              <th scope="col" className={styles.colTitle}>
                Tên thông báo
              </th>
              <th scope="col">Nội dung thông báo</th>
              {hasActions && (
                <th scope="col" className={styles.colActions}>
                  Hành động
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              const plainContent = toPlainText(item.noiDung) || (item.noiDung ? '[Hình ảnh]' : '');

              return (
                <tr key={item.id} className={isSelected ? styles.rowSelected : undefined}>
                  {isSelectable && (
                    <td className={styles.colCheck}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={isSelected}
                        disabled={isUpdating}
                        onChange={() => onToggleOne(item.id)}
                        aria-label={`Chọn thông báo ${item.tenThongBao}`}
                      />
                    </td>
                  )}
                  <td className={styles.colDate}>{formatDate(item.ngay)}</td>
                  <td className={`${styles.colTitle} ${styles.titleCell}`}>{item.tenThongBao}</td>
                  <td className={styles.contentCell}>
                    <span className={styles.clamp}>{plainContent}</span>
                  </td>
                  {hasActions && (
                    <td className={styles.colActions}>
                      <div className={styles.actions}>
                        {onEdit && (
                          <TableActionButton
                            icon="pencil"
                            label="Sửa"
                            onClick={() => onEdit(item)}
                            ariaLabel={`Sửa thông báo ${item.tenThongBao}`}
                          />
                        )}
                        {onDelete && (
                          <TableActionButton
                            icon="trash"
                            label="Xóa"
                            variant="danger"
                            onClick={() => onDelete(item)}
                            ariaLabel={`Xóa thông báo ${item.tenThongBao}`}
                          />
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {footer}
    </div>
  );
}
