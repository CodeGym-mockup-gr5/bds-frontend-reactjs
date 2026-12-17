import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../../components/Icon';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import { formatDate } from '../../../utils/format';
import headerStyles from '../../shared/layout/Header.module.css';
import useSoThongBaoChuaDoc from '../hooks/useSoThongBaoChuaDoc';
import useThongBaoDropdown from '../hooks/useThongBaoDropdown';
import { getTomTat } from '../utils/thongBaoText';
import styles from './NotificationBellDropdown.module.css';

const SKELETON_ROWS = ['sk-1', 'sk-2', 'sk-3'];

function DropdownBody({ isPending, isError, items, onRetry, onItemClick }) {
  if (isPending) {
    return (
      <div className={styles.skeletonList} aria-busy="true">
        {SKELETON_ROWS.map((key) => (
          <div key={key} className={styles.skeletonRow}>
            <span className={`${styles.skeleton} ${styles.skeletonTitle}`} />
            <span className={`${styles.skeleton} ${styles.skeletonText}`} />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.stateBox}>
        <p className={styles.stateText}>Không thể tải thông báo.</p>
        <button type="button" className={styles.retryBtn} onClick={onRetry}>
          Thử lại
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.stateBox}>
        <p className={styles.stateText}>Chưa có thông báo nào</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {items.map((item) => {
        const key = item.thongBaoId ?? item.id;
        const isUnread = !item.daXem;
        const tomTat = getTomTat(item);

        return (
          <li key={key} className={styles.listItem}>
            <button
              type="button"
              className={`${styles.itemBtn} ${isUnread ? styles.itemUnread : ''}`}
              onClick={() => onItemClick(item)}
            >
              <span
                className={`${styles.dot} ${isUnread ? styles.dotUnread : ''}`}
                aria-hidden="true"
              />
              <div className={styles.itemContent}>
                <div className={styles.itemHeader}>
                  <span className={`${styles.itemTitle} ${isUnread ? styles.itemTitleUnread : ''}`}>
                    {item.tenThongBao}
                  </span>
                  <time dateTime={item.ngay} className={styles.itemDate}>
                    {formatDate(item.ngay)}
                  </time>
                </div>
                {tomTat && <p className={styles.itemDesc}>{tomTat}</p>}
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default function NotificationBellDropdown({ onOpen = null }) {
  const navigate = useNavigate();
  const { hasRole } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);

  const basePath = hasRole([ROLES.ADMIN, ROLES.NHAN_VIEN])
    ? '/admin/thong-bao/cua-toi'
    : '/thong-bao';

  const { soChuaDoc } = useSoThongBaoChuaDoc();
  const { items, isPending, isError, refetch, markDaDoc, markAllDaDoc, isMarkingAll } =
    useThongBaoDropdown(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !triggerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const badgeText = soChuaDoc > 99 ? '99+' : String(soChuaDoc);
  const notificationLabel = soChuaDoc > 0 ? `Thông báo (${soChuaDoc} chưa đọc)` : 'Thông báo';

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        onOpen?.();
      }
      return next;
    });
  };

  const handleItemClick = (item) => {
    const targetId = item.thongBaoId ?? item.id;
    if (!item.daXem && item.thongBaoId) {
      markDaDoc(item.thongBaoId);
    }
    setIsOpen(false);
    navigate(item.duongDan || `${basePath}?mo=${targetId}`);
  };

  return (
    <div className={styles.wrapper}>
      <button
        ref={triggerRef}
        type="button"
        className={headerStyles.notificationButton}
        onClick={handleToggle}
        aria-label={notificationLabel}
        title={notificationLabel}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <Icon name="bell" size={20} />
        {soChuaDoc > 0 && <span className={headerStyles.notificationBadge}>{badgeText}</span>}
      </button>

      {isOpen && (
        <div
          ref={dropdownRef}
          className={styles.panel}
          role="dialog"
          aria-label="Thông báo gần đây"
        >
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Thông báo</span>
            <button
              type="button"
              className={styles.markAllBtn}
              disabled={soChuaDoc === 0 || isMarkingAll}
              onClick={() => markAllDaDoc()}
            >
              {isMarkingAll ? 'Đang xử lý...' : 'Đọc tất cả'}
            </button>
          </div>

          <div className={styles.panelBody}>
            <DropdownBody
              isPending={isPending}
              isError={isError}
              items={items}
              onRetry={() => refetch()}
              onItemClick={handleItemClick}
            />
          </div>

          <div className={styles.panelFooter}>
            <Link to={basePath} className={styles.viewAllLink} onClick={() => setIsOpen(false)}>
              Xem tất cả thông báo
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
