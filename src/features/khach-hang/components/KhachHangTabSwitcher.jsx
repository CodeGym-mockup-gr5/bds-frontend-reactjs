import { Link } from 'react-router-dom';
import styles from './KhachHangTabSwitcher.module.css';

export default function KhachHangTabSwitcher({ activeTab = 'list' }) {
  return (
    <nav className={styles.switcher} aria-label="Chế độ quản lý khách hàng">
      <Link
        to="/admin/khach-hang"
        className={`${styles.tab} ${activeTab === 'list' ? styles.tabActive : ''}`}
        aria-current={activeTab === 'list' ? 'page' : undefined}
        data-label="Danh sách"
      >
        Danh sách
      </Link>
      <Link
        to="/admin/khach-hang/cho-duyet"
        className={`${styles.tab} ${activeTab === 'approval' ? styles.tabActive : ''}`}
        aria-current={activeTab === 'approval' ? 'page' : undefined}
        data-label="Duyệt"
      >
        Duyệt
      </Link>
    </nav>
  );
}
