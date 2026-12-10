import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Không tìm thấy trang</h1>
        <p className={styles.description}>
          Đường dẫn bạn truy cập không tồn tại hoặc đã bị thay đổi.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.primaryButton}>
            Về trang chủ
          </Link>
          <Link to="/bat-dong-san" className={styles.secondaryButton}>
            Xem bất động sản
          </Link>
        </div>
      </div>
    </section>
  );
}
