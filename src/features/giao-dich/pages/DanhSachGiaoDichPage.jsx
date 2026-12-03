import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Pagination from '../../../components/Pagination';
import scrollToTop from '../../../utils/scrollUtils';
import GiaoDichFilterCard from '../components/GiaoDichFilterCard';
import GiaoDichFormModal from '../components/GiaoDichFormModal';
import GiaoDichTabs from '../components/GiaoDichTabs';
import GiaoDichTable from '../components/GiaoDichTable';
import {
  GiaoDichEmptyData,
  GiaoDichEmptySearch,
  GiaoDichError,
  GiaoDichLoading,
} from '../components/GiaoDichListStates';
import XoaGiaoDichModal from '../components/XoaGiaoDichModal';
import { GIAO_DICH_LIST_PATH, GIAO_DICH_PAGE_SIZE } from '../constants/giaoDichOptions';
import useDanhSachGiaoDich from '../hooks/useDanhSachGiaoDich';
import useXoaGiaoDich from '../hooks/useXoaGiaoDich';
import styles from './DanhSachGiaoDichPage.module.css';

function formatHienThi(page, count, totalElements) {
  const from = page * GIAO_DICH_PAGE_SIZE + 1;
  const to = page * GIAO_DICH_PAGE_SIZE + count;
  return `Hiển thị ${from}–${to} trên ${totalElements} giao dịch`;
}

export default function DanhSachGiaoDichPage() {
  const navigate = useNavigate();
  const {
    draftFilter,
    changeFilter,
    khoangNgayError,
    hasFilter,
    search,
    resetFilter,
    page,
    setPage,
    items,
    totalElements,
    totalPages,
    isPending,
    isFetching,
    isPlaceholderData,
    isError,
    refetch,
  } = useDanhSachGiaoDich();

  const { selectedGiaoDich, isDeleting, openDeleteModal, closeDeleteModal, confirmDelete } =
    useXoaGiaoDich();
  const [isThemOpen, setIsThemOpen] = useState(false);

  // The new transaction is the newest one, so it shows at the top of the first page.
  const handleCreated = () => {
    setIsThemOpen(false);
    setPage(0);
  };

  const handleSearch = () => {
    if (search()) {
      scrollToTop();
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage - 1);
    scrollToTop();
  };

  const renderContent = () => {
    if (isError) {
      return <GiaoDichError onRetry={() => refetch()} />;
    }

    // Skeleton only on the first load; later pages keep the previous rows dimmed to avoid layout shift.
    if (isPending) {
      return <GiaoDichLoading />;
    }

    if (totalElements === 0) {
      return hasFilter ? <GiaoDichEmptySearch onClear={resetFilter} /> : <GiaoDichEmptyData />;
    }

    return (
      <>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{`${totalElements} giao dịch`}</h2>
          <span className={styles.cardCount}>Sắp xếp: Ngày giao dịch mới nhất</span>
        </div>
        <GiaoDichTable
          items={items}
          onView={(gd) => navigate(`${GIAO_DICH_LIST_PATH}/${gd.id}`)}
          onDelete={openDeleteModal}
          isUpdating={isPlaceholderData}
        />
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
          <h1 className={styles.title}>Quản lý giao dịch</h1>
          <p className={styles.description}>
            Theo dõi các giao dịch mua bán do trung tâm môi giới thực hiện.
          </p>
        </div>
        <button type="button" className={styles.addButton} onClick={() => setIsThemOpen(true)}>
          <span aria-hidden="true">+</span>
          <span>Thêm giao dịch</span>
        </button>
      </div>

      <GiaoDichTabs />

      <GiaoDichFilterCard
        filter={draftFilter}
        khoangNgayError={khoangNgayError}
        onChange={changeFilter}
        onSubmit={handleSearch}
        onReset={resetFilter}
        disabled={isFetching && !isPlaceholderData}
      />

      <div className={styles.card}>{renderContent()}</div>

      <XoaGiaoDichModal
        giaoDich={selectedGiaoDich}
        isDeleting={isDeleting}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      <GiaoDichFormModal
        isOpen={isThemOpen}
        onClose={() => setIsThemOpen(false)}
        onSaved={handleCreated}
      />
    </div>
  );
}
