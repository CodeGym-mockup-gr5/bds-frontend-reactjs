import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import useAuth from '../../../hooks/useAuth';
import { ROLES, hasAnyRole } from '../../../utils/auth';
import TongQuanThongBao from '../components/TongQuanThongBao';
import { getMenuItemsForUser } from '../layout/admin/adminMenu';
import styles from './TongQuanPage.module.css';

function ShortcutContent({ item }) {
  return (
    <>
      <span className={styles.iconWrap}>
        <Icon name={item.icon} size={24} />
      </span>
      <span className={styles.label}>{item.label}</span>
      {!item.to && <span className={styles.soon}>Sắp có</span>}
    </>
  );
}

export default function TongQuanPage() {
  const { user } = useAuth();
  const menuItems = getMenuItemsForUser(user);
  const vaiTroLabel = hasAnyRole(user, [ROLES.ADMIN]) ? 'Quản trị viên' : 'Nhân viên';
  const hoTen = user?.hoTen || user?.tenDangNhap || '';

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Xin chào, {hoTen}</h1>
        <p className={styles.subtitle}>Vai trò: {vaiTroLabel}</p>
      </div>

      <div className={styles.layout}>
        <TongQuanThongBao />

        <ul className={styles.grid} aria-label="Lối tắt">
          {menuItems.map((item) => (
            <li key={item.key}>
              {item.to ? (
                <Link to={item.to} className={styles.card}>
                  <ShortcutContent item={item} />
                </Link>
              ) : (
                <div className={`${styles.card} ${styles.cardDisabled}`} aria-disabled="true">
                  <ShortcutContent item={item} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
