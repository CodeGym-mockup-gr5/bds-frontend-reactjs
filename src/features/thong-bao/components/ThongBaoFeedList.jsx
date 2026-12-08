import { formatDate } from '../../../utils/format';
import { sanitizeThongBaoHtml, toPlainText } from '../utils/thongBaoHtml';
import styles from './ThongBaoFeedList.module.css';

export default function ThongBaoFeedList({
  items,
  expandedId = null,
  onSelectItem = null,
  isUpdating = false,
  footer = null,
}) {
  return (
    <div className={styles.card} aria-busy={isUpdating}>
      <ul className={`${styles.list} ${isUpdating ? styles.listUpdating : ''}`}>
        {items.map((item) => {
          const itemKey = item.thongBaoId ?? item.id;
          const hasReadStatus = typeof item.daXem === 'boolean';
          const isUnread = hasReadStatus && !item.daXem;
          const isExpanded = expandedId === itemKey;
          const itemClasses = [styles.item, isUnread ? styles.itemUnread : '']
            .filter(Boolean)
            .join(' ');
          const descriptionClasses = [
            styles.description,
            isExpanded ? styles.descriptionExpanded : styles.descriptionCollapsed,
          ].join(' ');

          const body = (
            <>
              <div className={styles.metaCol}>
                {hasReadStatus && (
                  <span
                    className={`${styles.statusDot} ${isUnread ? styles.statusDotUnread : styles.statusDotRead}`}
                    aria-hidden="true"
                  />
                )}
                <time dateTime={item.ngay} className={styles.date}>
                  {formatDate(item.ngay)}
                </time>
              </div>
              <div className={styles.content}>
                <div className={styles.titleRow}>
                  <h2 className={`${styles.title} ${isUnread ? styles.titleUnread : ''}`}>
                    {item.tenThongBao}
                  </h2>
                  {isUnread && <span className={styles.unreadTag}>Mới</span>}
                </div>
                {item.noiDung &&
                  (isExpanded ? (
                    <div
                      className={descriptionClasses}
                      // eslint-disable-next-line react/no-danger
                      dangerouslySetInnerHTML={{ __html: sanitizeThongBaoHtml(item.noiDung) }}
                    />
                  ) : (
                    <p className={descriptionClasses}>
                      {toPlainText(item.noiDung) || '[Hình ảnh]'}
                    </p>
                  ))}
                {isExpanded && item.tenNguoiTao && (
                  <p className={styles.sender}>Người gửi: {item.tenNguoiTao}</p>
                )}
              </div>
            </>
          );

          return (
            <li key={itemKey} className={itemClasses}>
              {onSelectItem ? (
                <button
                  type="button"
                  className={styles.itemButton}
                  onClick={() => onSelectItem(item)}
                  aria-expanded={isExpanded}
                >
                  {body}
                </button>
              ) : (
                <div className={styles.itemStatic}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      {footer}
    </div>
  );
}
