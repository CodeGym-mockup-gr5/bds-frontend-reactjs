import { useId } from 'react';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import ThongBaoAdminPanel from '../components/ThongBaoAdminPanel';
import ThongBaoResults from '../components/ThongBaoResults';
import useDanhSachThongBao from '../hooks/useDanhSachThongBao';
import useScrollToTop from '../hooks/useScrollToTop';
import styles from './QuanLyThongBaoPage.module.css';

export default function QuanLyThongBaoPage() {
  const titleId = useId();
  const { ref: pageRef, scrollToTop } = useScrollToTop();
  const danhSach = useDanhSachThongBao();
  const { hasRole } = useAuth();
  const isAdmin = hasRole([ROLES.ADMIN]);

  return (
    <section ref={pageRef} className={styles.page} aria-labelledby={titleId}>
      <header className={styles.header}>
        <h1 id={titleId} className={styles.title}>
          {isAdmin ? 'Danh sách thông báo' : 'Thông báo'}
        </h1>
        <p className={styles.description}>
          {isAdmin
            ? 'Quản lý và cập nhật thông báo nội bộ của trung tâm.'
            : 'Thông báo nội bộ của trung tâm.'}
        </p>
      </header>

      {isAdmin ? (
        <ThongBaoAdminPanel danhSach={danhSach} onPageChange={scrollToTop} />
      ) : (
        <ThongBaoResults danhSach={danhSach} onPageChange={scrollToTop} />
      )}
    </section>
  );
}
