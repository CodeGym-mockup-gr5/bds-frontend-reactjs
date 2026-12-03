import Pagination from '../../../components/Pagination';
import scrollToTop from '../../../utils/scrollUtils';
import GiaoDichSearchCard from '../components/GiaoDichSearchCard';
import GiaoDichTable from '../components/GiaoDichTable';
import {
  GiaoDichEmptyData,
  GiaoDichEmptySearch,
  GiaoDichError,
  GiaoDichLoading,
} from '../components/GiaoDichListStates';
import XoaGiaoDichModal from '../components/XoaGiaoDichModal';
import useDanhSachGiaoDich from '../hooks/useDanhSachGiaoDich';
import useXoaGiaoDich from '../hooks/useXoaGiaoDich';
import styles from './DanhSachGiaoDichPage.module.css';

export default function DanhSachGiaoDichPage() {
  const {
    draftTuKhoa,
    setDraftTuKhoa,
    tuKhoa,
    search,
    clearSearch,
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

  const handleSearch = (e) => {
    search(e);
    scrollToTop();
  };

  const handlePageChange = (newPage) => {
    setPage(newPage - 1);
    scrollToTop();
  };

  const renderContent = () => {
    if (isError) {
      return <GiaoDichError onRetry={() => refetch()} />;
    }

    if (isPending || isPlaceholderData) {
      return <GiaoDichLoading />;
    }

    if (totalElements === 0) {
      return tuKhoa ? (
        <GiaoDichEmptySearch tuKhoa={tuKhoa} onClear={clearSearch} />
      ) : (
        <GiaoDichEmptyData />
      );
    }

    return (
      <>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{`${totalElements} giao dịch`}</h2>
          <span className={styles.cardCount}>Mới nhất trước</span>
        </div>
        {/* SRS 5.8.2: the detail page is added in the next part, so Chi tiết stays disabled here. */}
        <GiaoDichTable items={items} onDelete={openDeleteModal} />
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <Pagination
              page={page + 1}
              totalPages={totalPages}
              onChange={handlePageChange}
              disabled={isFetching}
            />
          </div>
        )}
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
        {/* SRS 5.8.1: the Thêm button opens the create form, which is built in 5.8.3. */}
        <button
          type="button"
          className={styles.addButton}
          disabled
          title="Chức năng thêm giao dịch đang được phát triển"
        >
          <span aria-hidden="true">+</span>
          <span>Thêm</span>
        </button>
      </div>

      <GiaoDichSearchCard
        value={draftTuKhoa}
        onChange={setDraftTuKhoa}
        onSubmit={handleSearch}
        disabled={isFetching && !isPlaceholderData}
      />

      <div className={styles.card}>{renderContent()}</div>

      <XoaGiaoDichModal
        giaoDich={selectedGiaoDich}
        isDeleting={isDeleting}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
