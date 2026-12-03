import { useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import BdsKhachHangFilterCard from '../components/BdsKhachHangFilterCard';
import BdsKhachHangHeader from '../components/BdsKhachHangHeader';
import BdsKhachHangTable from '../components/BdsKhachHangTable';
import useBatDongSanKhachHang from '../hooks/useBatDongSanKhachHang';
import styles from './BatDongSanKhachHangPage.module.css';

export default function BatDongSanKhachHangPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const tableRef = useRef(null);

  const {
    khachHang,
    thongKe,
    draftKeyword,
    setDraftKeyword,
    appliedKeyword,
    tinhTrang,
    isFiltered,
    page,
    setPage,
    pageSize,
    handlePageSizeChange,
    handleSelectTinhTrang,
    handleApplySearch,
    handleResetFilters,
    handleXemNhuCau,
    items,
    totalElements,
    totalPages,
    isInitialLoading,
    isTableLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useBatDongSanKhachHang(id);

  const isNotFound = error?.response?.status === 404;

  const handleBack = () => {
    if (location.key !== 'default') {
      navigate(-1);
      return;
    }
    navigate(`/admin/khach-hang/${id}`);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={styles.page}>
      <BdsKhachHangHeader
        khachHangId={id}
        khachHang={khachHang}
        thongKe={thongKe}
        isInitialLoading={isInitialLoading}
        onBack={handleBack}
      />

      <BdsKhachHangFilterCard
        maKh={khachHang?.maKh}
        draftKeyword={draftKeyword}
        tinhTrang={tinhTrang}
        thongKe={thongKe}
        disabled={isInitialLoading || isNotFound}
        onKeywordChange={setDraftKeyword}
        onSelectTinhTrang={handleSelectTinhTrang}
        onSubmit={handleApplySearch}
      />

      <div ref={tableRef} className={styles.tableAnchor}>
        <BdsKhachHangTable
          maKh={khachHang?.maKh}
          items={items}
          page={page}
          pageSize={pageSize}
          totalElements={totalElements}
          totalPages={totalPages}
          appliedKeyword={appliedKeyword}
          isFiltered={isFiltered}
          isTableLoading={isTableLoading}
          isFetching={isFetching}
          isError={isError}
          isNotFound={isNotFound}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onResetFilters={handleResetFilters}
          onRetry={refetch}
          onBackToList={() => navigate('/admin/khach-hang')}
          onXemNhuCau={handleXemNhuCau}
        />
      </div>
    </div>
  );
}
