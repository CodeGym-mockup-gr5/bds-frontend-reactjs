import { useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import NhuCauFormModal from '../../nhu-cau/components/NhuCauFormModal';
import NhuCauKhachHangFilterCard from '../components/NhuCauKhachHangFilterCard';
import NhuCauKhachHangHeader from '../components/NhuCauKhachHangHeader';
import NhuCauKhachHangTable from '../components/NhuCauKhachHangTable';
import useNhuCauKhachHang from '../hooks/useNhuCauKhachHang';
import useThemNhuCauChoKhachHang from '../hooks/useThemNhuCauChoKhachHang';
import styles from './BatDongSanKhachHangPage.module.css';

export default function NhuCauKhachHangPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const tableRef = useRef(null);

  const {
    khachHang,
    isAdmin,
    draftFilter,
    dienTichError,
    isFiltered,
    page,
    setPage,
    pageSize,
    items,
    totalElements,
    totalPages,
    isInitialLoading,
    isTableLoading,
    isFetching,
    isError,
    errorStatus,
    errorMessage,
    handleFilterChange,
    handleApplyFilters,
    handleResetFilters,
    handlePageSizeChange,
    refetch,
  } = useNhuCauKhachHang(id);
  const form = useThemNhuCauChoKhachHang(id);

  const isNotFound = errorStatus === 404;
  const canAddNhuCau = Boolean(khachHang) && !isNotFound;

  const handleBack = () => {
    if (location.key !== 'default') {
      navigate(-1);
      return;
    }
    navigate(`/admin/khach-hang/${id}`);
  };

  const handleViewGoiY = (nhuCau) => {
    navigate(`/admin/khach-hang/${id}/nhu-cau/${nhuCau.id}/goi-y`, {
      state: {
        nhuCau,
        khachHang: khachHang ? { maKh: khachHang.maKh, hoTen: khachHang.hoTen } : null,
      },
    });
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={styles.page}>
      <NhuCauKhachHangHeader
        khachHangId={id}
        khachHang={khachHang}
        totalElements={totalElements}
        isAdmin={isAdmin}
        isInitialLoading={isInitialLoading}
        onBack={handleBack}
        onAdd={canAddNhuCau ? form.openCreate : undefined}
      />

      <NhuCauKhachHangFilterCard
        draftFilter={draftFilter}
        dienTichError={dienTichError}
        isFiltered={isFiltered}
        disabled={isInitialLoading || isNotFound}
        onFilterChange={handleFilterChange}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />

      <div ref={tableRef} className={styles.tableAnchor}>
        <NhuCauKhachHangTable
          maKh={khachHang?.maKh}
          isAdmin={isAdmin}
          items={items}
          page={page}
          pageSize={pageSize}
          totalElements={totalElements}
          totalPages={totalPages}
          isFiltered={isFiltered}
          isTableLoading={isTableLoading}
          isFetching={isFetching}
          isError={isError}
          errorStatus={errorStatus}
          errorMessage={errorMessage}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onResetFilters={handleResetFilters}
          onRetry={refetch}
          onBackToList={() => navigate('/admin/khach-hang')}
          onViewGoiY={handleViewGoiY}
        />
      </div>

      <NhuCauFormModal form={form} />
    </div>
  );
}
