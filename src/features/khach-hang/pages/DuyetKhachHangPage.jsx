import { useNavigate } from 'react-router-dom';
import scrollToTop from '../../../utils/scrollUtils';
import DuyetKhachHangModal from '../components/DuyetKhachHangModal';
import DuyetKhachHangTable from '../components/DuyetKhachHangTable';
import { EmptyUsersIcon } from '../components/KhachHangIcons';
import { KhachHangError, KhachHangLoading } from '../components/KhachHangListStates';
import KhachHangPagination from '../components/KhachHangPagination';
import KhachHangTabSwitcher from '../components/KhachHangTabSwitcher';
import TuChoiKhachHangModal from '../components/TuChoiKhachHangModal';
import useDanhSachChoDuyet from '../hooks/useDanhSachChoDuyet';
import useDuyetKhachHang from '../hooks/useDuyetKhachHang';
import styles from './DuyetKhachHangPage.module.css';

export default function DuyetKhachHangPage() {
  const navigate = useNavigate();
  const {
    page,
    setPage,
    items,
    totalElements,
    totalPages,
    pageSize,
    isPending,
    isFetching,
    isPlaceholderData,
    isError,
    refetch,
  } = useDanhSachChoDuyet();

  const {
    selectedKhachHang,
    isApproving,
    openApproveModal,
    closeApproveModal,
    confirmApprove,
    rejectedKhachHang,
    isRejecting,
    rejectFieldError,
    clearRejectFieldError,
    openRejectModal,
    closeRejectModal,
    confirmReject,
  } = useDuyetKhachHang({
    onApproved: () => {
      if (items.length === 1 && page > 0) {
        setPage((prev) => Math.max(0, prev - 1));
      }
    },
  });

  const handleViewDetail = (item) => {
    navigate(`/admin/khach-hang/${item.id}`);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    scrollToTop();
  };

  const renderContent = () => {
    if (isError) {
      return <KhachHangError onRetry={() => refetch()} />;
    }

    if (isPending || isPlaceholderData) {
      return <KhachHangLoading />;
    }

    if (totalElements === 0) {
      return (
        <div className={styles.emptyBox} role="status">
          <div className={styles.emptyIcon}>
            <EmptyUsersIcon size={36} />
          </div>
          <h2 className={styles.emptyTitle}>Không có yêu cầu chờ duyệt</h2>
          <p className={styles.emptyDesc}>
            Hiện không có khách hàng nào đang chờ duyệt đăng tin bán.
          </p>
          <button
            type="button"
            className={styles.backButton}
            onClick={() => navigate('/admin/khach-hang')}
          >
            Về danh sách khách hàng
          </button>
        </div>
      );
    }

    return (
      <>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitleGroup}>
            <h2 className={styles.cardTitle}>Danh sách khách chờ duyệt</h2>
            <span className={styles.pendingBadge}>{`• ${totalElements} chờ duyệt`}</span>
          </div>
          <p className={styles.orderNote}>Ưu tiên khách gửi yêu cầu sớm nhất lên đầu</p>
        </div>

        <DuyetKhachHangTable
          items={items}
          onViewDetail={handleViewDetail}
          onApprove={openApproveModal}
          onReject={openRejectModal}
        />

        <KhachHangPagination
          page={page}
          pageSize={pageSize}
          totalElements={totalElements}
          totalPages={totalPages}
          disabled={isFetching}
          onChange={handlePageChange}
        />
      </>
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quản lý khách hàng</h1>
        <KhachHangTabSwitcher activeTab="approval" />
      </div>

      <div className={styles.card}>{renderContent()}</div>

      <DuyetKhachHangModal
        khachHang={selectedKhachHang}
        isApproving={isApproving}
        onClose={closeApproveModal}
        onConfirm={confirmApprove}
      />

      <TuChoiKhachHangModal
        khachHang={rejectedKhachHang}
        isRejecting={isRejecting}
        serverError={rejectFieldError}
        onClearServerError={clearRejectFieldError}
        onClose={closeRejectModal}
        onConfirm={confirmReject}
      />
    </div>
  );
}
