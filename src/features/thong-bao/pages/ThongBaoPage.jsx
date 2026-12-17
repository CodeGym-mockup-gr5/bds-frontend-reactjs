import { useEffect, useId, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import ThongBaoFeedList from '../components/ThongBaoFeedList';
import {
  ThongBaoFeedEmpty,
  ThongBaoFeedError,
  ThongBaoFeedLoading,
} from '../components/ThongBaoFeedStates';
import ThongBaoPagination from '../components/ThongBaoPagination';
import useSoThongBaoChuaDoc from '../hooks/useSoThongBaoChuaDoc';
import useThongBaoCuaToi from '../hooks/useThongBaoCuaToi';
import useScrollToTop from '../hooks/useScrollToTop';
import styles from './ThongBaoPage.module.css';

function ThongBaoFeedResults({ danhSach, expandedId, onSelectItem, onPageChange }) {
  if (danhSach.isError) {
    return <ThongBaoFeedError onRetry={() => danhSach.refetch()} />;
  }
  if (danhSach.isPending) {
    return <ThongBaoFeedLoading />;
  }
  if (danhSach.totalElements === 0) {
    return <ThongBaoFeedEmpty chiChuaDoc={danhSach.chiChuaDoc} />;
  }

  const isUpdating = danhSach.isFetching && danhSach.isPlaceholderData;

  const handleChangePage = (nextPage) => {
    danhSach.setPage(nextPage);
    onPageChange();
  };

  return (
    <ThongBaoFeedList
      items={danhSach.items}
      expandedId={expandedId}
      onSelectItem={onSelectItem}
      isUpdating={isUpdating}
      footer={
        danhSach.totalPages > 1 ? (
          <ThongBaoPagination
            page={danhSach.page}
            size={danhSach.size}
            itemCount={danhSach.items.length}
            totalElements={danhSach.totalElements}
            totalPages={danhSach.totalPages}
            rangePage={danhSach.displayedPage}
            disabled={isUpdating}
            onChange={handleChangePage}
          />
        ) : null
      }
    />
  );
}

export default function ThongBaoPage() {
  const titleId = useId();
  const location = useLocation();
  const navigate = useNavigate();
  const { hasRole } = useAuth();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isAdmin = hasRole([ROLES.ADMIN]);
  const { ref: pageRef, scrollToTop } = useScrollToTop();
  const danhSach = useThongBaoCuaToi();
  const { soChuaDoc } = useSoThongBaoChuaDoc();
  const [searchParams] = useSearchParams();
  const moParam = searchParams.get('mo');
  const parsedMoId = moParam && Number.isFinite(Number(moParam)) ? Number(moParam) : null;
  const [expandedId, setExpandedId] = useState(parsedMoId);
  const { changeFilter } = danhSach;

  useEffect(() => {
    if (parsedMoId !== null) {
      setExpandedId(parsedMoId);
      changeFilter(false);
    }
  }, [parsedMoId, changeFilter]);

  const handleSelectItem = (item) => {
    if (item.duongDan) {
      if (!item.daXem && item.thongBaoId) {
        danhSach.markDaDoc(item.thongBaoId);
      }
      navigate(item.duongDan);
      return;
    }
    const key = item.thongBaoId ?? item.id;
    setExpandedId((prev) => (prev === key ? null : key));
    if (!item.daXem && item.thongBaoId) {
      danhSach.markDaDoc(item.thongBaoId);
    }
  };

  const handleChangeFilter = (chiChuaDoc) => {
    setExpandedId(null);
    danhSach.changeFilter(chiChuaDoc);
  };

  return (
    <section
      ref={pageRef}
      className={isAdminRoute ? styles.pageAdmin : styles.page}
      aria-labelledby={titleId}
    >
      <div className={styles.container}>
        {!isAdminRoute && (
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/" className={styles.breadcrumbLink}>
              Trang chủ
            </Link>
            <span className={styles.breadcrumbSeparator} aria-hidden="true">
              /
            </span>
            <span className={styles.breadcrumbCurrent} aria-current="page">
              Thông báo
            </span>
          </nav>
        )}

        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div>
              <h1 id={titleId} className={styles.title}>
                Thông báo của tôi
              </h1>
              <p className={styles.subtitle}>
                Cập nhật các thông báo mới nhất từ trung tâm. Bấm vào thông báo để xem chi tiết.
              </p>
            </div>
            <div className={styles.headerActions}>
              {isAdmin && (
                <Link to="/admin/thong-bao" className={styles.manageLink}>
                  Quản lý thông báo
                </Link>
              )}
              <button
                type="button"
                className={styles.markAllButton}
                disabled={soChuaDoc === 0 || danhSach.isMarkingAll}
                onClick={() => danhSach.markAllDaDoc()}
              >
                {danhSach.isMarkingAll ? 'Đang xử lý...' : 'Đánh dấu tất cả đã đọc'}
              </button>
            </div>
          </div>

          <div className={styles.filterTabs} role="tablist" aria-label="Lọc thông báo">
            <button
              type="button"
              role="tab"
              aria-selected={!danhSach.chiChuaDoc}
              className={`${styles.filterTab} ${!danhSach.chiChuaDoc ? styles.filterTabActive : ''}`}
              onClick={() => handleChangeFilter(false)}
            >
              Tất cả
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={danhSach.chiChuaDoc}
              className={`${styles.filterTab} ${danhSach.chiChuaDoc ? styles.filterTabActive : ''}`}
              onClick={() => handleChangeFilter(true)}
            >
              {soChuaDoc > 0 ? `Chưa đọc (${soChuaDoc})` : 'Chưa đọc'}
            </button>
          </div>
        </header>

        <ThongBaoFeedResults
          danhSach={danhSach}
          expandedId={expandedId}
          onSelectItem={handleSelectItem}
          onPageChange={scrollToTop}
        />
      </div>
    </section>
  );
}
