import { NavLink } from 'react-router-dom';
import { GIAO_DICH_LIST_PATH, GOI_Y_PATH } from '../constants/giaoDichOptions';
import styles from './GiaoDichTabs.module.css';

const TABS = [
  { to: GIAO_DICH_LIST_PATH, label: 'Danh sách giao dịch', end: true },
  { to: GOI_Y_PATH, label: 'Gợi ý giao dịch', end: false },
];

/** Switch between the transaction list (5.8.1) and the suggestions (5.8.5), as in the Figma frame. */
export default function GiaoDichTabs() {
  return (
    <nav className={styles.tabs} aria-label="Giao dịch">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) => (isActive ? `${styles.tab} ${styles.active}` : styles.tab)}
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}
