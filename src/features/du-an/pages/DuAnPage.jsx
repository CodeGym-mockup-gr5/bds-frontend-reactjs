import { useId } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import styles from './DuAnPage.module.css';

export default function DuAnPage() {
  const titleId = useId();

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/" className={styles.breadcrumbLink}>
            Trang chủ
          </Link>
          <span className={styles.breadcrumbSeparator} aria-hidden="true">
            /
          </span>
          <span className={styles.breadcrumbCurrent} aria-current="page">
            Dự án
          </span>
        </nav>

        <header className={styles.header}>
          <h1 id={titleId} className={styles.title}>
            Dự án bất động sản
          </h1>
          <p className={styles.subtitle}>
            Không gian cập nhật các dự án bất động sản nổi bật do REALIA kết nối và phân phối.
          </p>
        </header>

        <div className={styles.emptyCard}>
          <div className={styles.iconWrapper} aria-hidden="true">
            <Icon name="home" size={32} />
          </div>

          <span className={styles.statusBadge}>Sắp ra mắt</span>

          <h2 className={styles.cardTitle}>Chưa có dự án được công bố</h2>
          <p className={styles.cardMessage}>
            Hiện tại chúng tôi đang ấp ủ những dự án mới trong tương lai. Hẹn gặp lại bạn sau nhé
          </p>

          <div className={styles.actions}>
            <Link to="/bat-dong-san" className={styles.primaryButton}>
              Xem nhà đất đang bán
            </Link>
            <Link to="/" className={styles.secondaryButton}>
              Về trang chủ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
