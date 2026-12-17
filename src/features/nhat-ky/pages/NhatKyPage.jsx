import Pagination from '../../../components/Pagination';
import scrollToTop from '../../../utils/scrollUtils';
import styles from '../../giao-dich/pages/DanhSachGiaoDichPage.module.css';
import NhatKyFilterCard from '../components/NhatKyFilterCard';
import { NhatKyEmpty, NhatKyError, NhatKyLoading } from '../components/NhatKyListStates';
import NhatKyTable from '../components/NhatKyTable';
import { NHAT_KY_PAGE_SIZE } from '../constants/nhatKyOptions';
import useDanhSachNhatKy from '../hooks/useDanhSachNhatKy';

function formatHienThi(page, count, totalElements) {
  const from = page * NHAT_KY_PAGE_SIZE + 1;
  const to = page * NHAT_KY_PAGE_SIZE + count;
  return `Hiển thị ${from}–${to} trên ${totalElements} bản ghi`;
}

export default function NhatKyPage() {
  const nhatKy = useDanhSachNhatKy();
  const { page, items, totalElements, totalPages, isFetching, isPlaceholderData } = nhatKy;

  const handleSearch = () => {
    if (nhatKy.search()) {
      scrollToTop();
    }
  };

  const handlePageChange = (newPage) => {
    nhatKy.setPage(newPage - 1);
    scrollToTop();
  };

  const renderContent = () => {
    if (nhatKy.isError) {
      return <NhatKyError onRetry={() => nhatKy.refetch()} />;
    }
    if (nhatKy.isPending) {
      return <NhatKyLoading />;
    }
    if (totalElements === 0) {
      return <NhatKyEmpty onClear={nhatKy.hasFilter ? nhatKy.resetFilter : null} />;
    }
    return (
      <>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{`${totalElements} bản ghi`}</h2>
          <span className={styles.cardCount}>Sắp xếp: Mới nhất</span>
        </div>
        <NhatKyTable items={items} isUpdating={isPlaceholderData} />
        <div className={styles.footer}>
          <span className={styles.footerText}>
            {formatHienThi(page, items.length, totalElements)}
          </span>
          {totalPages > 1 && (
            <Pagination
              page={page + 1}
              totalPages={totalPages}
              onChange={handlePageChange}
              disabled={isFetching}
            />
          )}
        </div>
      </>
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Nhật ký hệ thống</h1>
          <p className={styles.description}>
            Theo dõi các thao tác quan trọng và lỗi phát sinh trong hệ thống.
          </p>
        </div>
      </div>

      <NhatKyFilterCard
        filter={nhatKy.draftFilter}
        khoangNgayError={nhatKy.khoangNgayError}
        onChange={nhatKy.changeFilter}
        onSubmit={handleSearch}
        onReset={nhatKy.resetFilter}
        disabled={isFetching && !isPlaceholderData}
      />

      <div className={styles.card}>{renderContent()}</div>
    </div>
  );
}
