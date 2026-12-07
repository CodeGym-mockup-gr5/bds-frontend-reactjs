import { formatDate } from '../../../utils/format';
import { getTomTat } from '../utils/thongBaoText';
import ThongBaoNoiDung from './ThongBaoNoiDung';
import styles from './ThongBaoFeedList.module.css';

function FeedItemSummary({ item, isUnread, hasReadStatus, showTomTat }) {
  const tomTat = showTomTat ? getTomTat(item) : '';

  return (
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
        {tomTat && <p className={styles.description}>{tomTat}</p>}
      </div>
    </>
  );
}

function FeedItemDetail({ id, item }) {
  return (
    <div id={id} className={styles.detail}>
      <ThongBaoNoiDung noiDung={item.noiDung} />
      {item.tenNguoiTao && <p className={styles.sender}>Người gửi: {item.tenNguoiTao}</p>}
    </div>
  );
}

function FeedItem({ item, isExpanded, onSelectItem }) {
  const itemKey = item.thongBaoId ?? item.id;
  const detailId = `thong-bao-noi-dung-${itemKey}`;
  const hasReadStatus = typeof item.daXem === 'boolean';
  const isUnread = hasReadStatus && !item.daXem;
  const itemClasses = [styles.item, isUnread ? styles.itemUnread : ''].filter(Boolean).join(' ');
  const summary = (
    <FeedItemSummary
      item={item}
      isUnread={isUnread}
      hasReadStatus={hasReadStatus}
      showTomTat={!isExpanded}
    />
  );

  if (!onSelectItem) {
    return (
      <li className={itemClasses}>
        <div className={styles.itemStatic}>{summary}</div>
      </li>
    );
  }

  return (
    <li className={itemClasses}>
      <button
        type="button"
        className={styles.itemButton}
        onClick={() => onSelectItem(item)}
        aria-expanded={isExpanded}
        aria-controls={isExpanded ? detailId : undefined}
      >
        {summary}
      </button>
      {isExpanded && <FeedItemDetail id={detailId} item={item} />}
    </li>
  );
}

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
          return (
            <FeedItem
              key={itemKey}
              item={item}
              isExpanded={expandedId === itemKey}
              onSelectItem={onSelectItem}
            />
          );
        })}
      </ul>
      {footer}
    </div>
  );
}
