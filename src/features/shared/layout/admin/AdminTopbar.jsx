import { Fragment } from 'react';
import { Link, useMatches } from 'react-router-dom';
import Icon from '../../../../components/Icon';
import useSoThongBaoChuaDoc from '../../../thong-bao/hooks/useSoThongBaoChuaDoc';
import headerStyles from '../Header.module.css';
import AdminAccountMenu from './AdminAccountMenu';
import styles from './AdminTopbar.module.css';

function getBreadcrumb(matches) {
  const found = [...matches].reverse().find((match) => match.handle?.breadcrumb);
  return found ? found.handle.breadcrumb : [];
}

export default function AdminTopbar() {
  const breadcrumb = getBreadcrumb(useMatches());
  const { soChuaDoc } = useSoThongBaoChuaDoc();
  const badgeText = soChuaDoc > 99 ? '99+' : String(soChuaDoc);
  const notificationLabel = soChuaDoc > 0 ? `Thông báo (${soChuaDoc} chưa đọc)` : 'Thông báo';

  return (
    <header className={styles.topbar}>
      <nav aria-label="Đường dẫn">
        <ol className={styles.breadcrumb}>
          {breadcrumb.map((label, index) => (
            <Fragment key={label}>
              {index > 0 && (
                <li className={styles.separator} aria-hidden="true">
                  /
                </li>
              )}
              <li aria-current={index === breadcrumb.length - 1 ? 'page' : undefined}>{label}</li>
            </Fragment>
          ))}
        </ol>
      </nav>

      <div className={styles.actions}>
        <Link
          to="/thong-bao"
          className={headerStyles.notificationButton}
          aria-label={notificationLabel}
          title={notificationLabel}
        >
          <Icon name="bell" size={20} />
          {soChuaDoc > 0 && <span className={headerStyles.notificationBadge}>{badgeText}</span>}
        </Link>
        <AdminAccountMenu />
      </div>
    </header>
  );
}
