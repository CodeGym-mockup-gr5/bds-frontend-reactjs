import { useNavigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import scrollToTop from '../../../utils/scrollUtils';
import KhachHangFilterCard from '../components/KhachHangFilterCard';
import { PlusIcon } from '../components/KhachHangIcons';
import {
  KhachHangEmptyData,
  KhachHangEmptySearch,
  KhachHangError,
  KhachHangLoading,
} from '../components/KhachHangListStates';
import KhachHangPagination from '../components/KhachHangPagination';
import KhachHangTabSwitcher from '../components/KhachHangTabSwitcher';
import KhachHangTable from '../components/KhachHangTable';
import useDanhSachKhachHang from '../hooks/useDanhSachKhachHang';
import styles from './DanhSachKhachHangPage.module.css';

export default function DanhSachKhachHangPage() {
  const navigate = useNavigate();
  const { hasRole } = useAuth();
  const isAdmin = hasRole([ROLES.ADMIN]);

  const {
    draftKeyword,
    setDraftKeyword,
    loaiKh,
    handleSelectLoaiKh,
    handleApplySearch,
    handleResetFilters,
    isFiltered,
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
  } = useDanhSachKhachHang();

  const handleAddNew = () => {
    navigate('/admin/khach-hang/them-moi');
  };

  const handleViewDetail = (item) => {
    navigate(`/admin/khach-hang/${item.id}`);
  };

  const handleEdit = (item) => {
    navigate(`/admin/khach-hang/${item.id}/sua`);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    scrollToTop();
  };

  const handleSearchSubmit = (event) => {
    handleApplySearch(event);
    scrollToTop();
  };

  const renderContent = () => {
    if (isError) {
      return <KhachHangError onRetry={() => refetch()} />;
    }

    if (isPending || isPlaceholderData) {
      return <KhachHangLoading />;
    }

    if (!isPlaceholderData && totalElements === 0) {
      if (isFiltered) {
        return <KhachHangEmptySearch onReset={handleResetFilters} />;
      }
      return <KhachHangEmptyData onAddNew={handleAddNew} />;
    }

    return (
      <>
        <KhachHangTable
          items={items}
          isAdmin={isAdmin}
          onViewDetail={handleViewDetail}
          onEdit={handleEdit}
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
        {isAdmin && <KhachHangTabSwitcher activeTab="list" />}
      </div>

      <KhachHangFilterCard
        loaiKh={loaiKh}
        keyword={draftKeyword}
        onSelectLoaiKh={handleSelectLoaiKh}
        onKeywordChange={setDraftKeyword}
        onSubmit={handleSearchSubmit}
      />

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Danh sách khách hàng</h2>
          <button type="button" className={styles.addButton} onClick={handleAddNew}>
            <PlusIcon size={16} />
            <span>Thêm khách hàng</span>
          </button>
        </div>
        {renderContent()}
      </div>
    </div>
  );
}
