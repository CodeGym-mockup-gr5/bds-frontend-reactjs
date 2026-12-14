import { Link } from 'react-router-dom';
import HoiThoaiInbox from '../components/HoiThoaiInbox';
import styles from './HoiThoaiPage.module.css';

export default function TinNhanTuVanPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Tin nhắn tư vấn</h1>
      <HoiThoaiInbox
        renderHeader={(hoiThoai) => (
          <div className={styles.headerInfo}>
            <Link to={`/bat-dong-san/${hoiThoai.batDongSan.id}`} className={styles.link}>
              {`Xem ${hoiThoai.batDongSan.maBds}`}
            </Link>
          </div>
        )}
      />
    </div>
  );
}
