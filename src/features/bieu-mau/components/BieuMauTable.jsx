import { useId } from 'react';
import Icon from '../../../components/Icon';
import { MSG_TEP_CHUA_CO } from '../constants/bieuMauOptions';
import BieuMauFileIcon from './BieuMauFileIcon';
import styles from './BieuMauTable.module.css';

function FileAction({ item }) {
  const hintId = useId();
  if (!item.duongDanTep) return null;
  const isPdf = item.loaiTep?.toUpperCase() === 'PDF';

  if (!/^https?:\/\//i.test(item.duongDanTep)) {
    return (
      <>
        <button
          type="button"
          className={`${styles.actionButton} ${styles.actionDisabled}`}
          aria-disabled="true"
          aria-describedby={hintId}
          title={MSG_TEP_CHUA_CO}
          onClick={(event) => event.preventDefault()}
        >
          <Icon name={isPdf ? 'eye' : 'download'} />
          {isPdf ? 'Xem' : 'Tải về'}
        </button>
        <span id={hintId} className={styles.srOnly}>
          {MSG_TEP_CHUA_CO}
        </span>
      </>
    );
  }

  if (isPdf) {
    return (
      <a
        href={item.duongDanTep}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.actionButton}
        aria-label={`Xem biểu mẫu ${item.tenBieuMau}`}
      >
        <Icon name="eye" />
        Xem
      </a>
    );
  }

  return (
    <a
      href={item.duongDanTep}
      download={item.tenTep || true}
      className={styles.actionButton}
      aria-label={`Tải về biểu mẫu ${item.tenBieuMau}`}
    >
      <Icon name="download" />
      Tải về
    </a>
  );
}

export default function BieuMauTable({
  items,
  isUpdating = false,
  canManage = false,
  footer = null,
  onEdit,
  onDelete,
}) {
  return (
    <div className={styles.card} aria-busy={isUpdating}>
      <div className={styles.scroller}>
        <table className={`${styles.table} ${isUpdating ? styles.tableUpdating : ''}`}>
          <thead>
            <tr>
              <th scope="col" className={styles.colCode}>
                Mã
              </th>
              <th scope="col" className={styles.colName}>
                Tên biểu mẫu
              </th>
              <th scope="col">Nội dung</th>
              <th scope="col" className={styles.colFile}>
                Tệp
              </th>
              <th scope="col" className={styles.colActions}>
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className={`${styles.colCode} ${styles.codeCell}`}>{item.maBm}</td>
                <td className={styles.nameCell}>{item.tenBieuMau}</td>
                <td className={styles.contentCell}>
                  <span className={styles.singleLine} title={item.noiDung || undefined}>
                    {item.noiDung}
                  </span>
                </td>
                <td>
                  {item.tenTep && (
                    <span className={styles.fileCell}>
                      <BieuMauFileIcon loaiTep={item.loaiTep} fileName={item.tenTep} />
                      <span className={styles.singleLine} title={item.tenTep}>
                        {item.tenTep}
                      </span>
                    </span>
                  )}
                </td>
                <td>
                  <div className={styles.actions}>
                    <FileAction item={item} />
                    {canManage && (
                      <>
                        <button
                          type="button"
                          className={styles.actionButton}
                          onClick={() => onEdit(item)}
                          aria-label={`Sửa biểu mẫu ${item.tenBieuMau}`}
                        >
                          <Icon name="pencil" />
                          Sửa
                        </button>
                        <button
                          type="button"
                          className={`${styles.actionButton} ${styles.danger}`}
                          onClick={() => onDelete(item)}
                          aria-label={`Xóa biểu mẫu ${item.tenBieuMau}`}
                        >
                          <Icon name="trash" />
                          Xóa
                        </button>
                      </>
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
