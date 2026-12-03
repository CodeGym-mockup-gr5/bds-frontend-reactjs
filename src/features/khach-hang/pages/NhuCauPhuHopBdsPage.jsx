import { useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import NhuCauPhuHopBdsHeader from '../components/NhuCauPhuHopBdsHeader';
import NhuCauPhuHopBdsTable from '../components/NhuCauPhuHopBdsTable';
import useNhuCauPhuHopBds from '../hooks/useNhuCauPhuHopBds';
import styles from './NhuCauPhuHopBdsPage.module.css';

export default function NhuCauPhuHopBdsPage() {
  const { id, batDongSanId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const tableRef = useRef(null);

  const {
    batDongSan,
    items,
    page,
    setPage,
    pageSize,
    sort,
    handlePageSizeChange,
    handleSortChange,
    totalElements,
    totalPages,
    isInitialLoading,
    isTableLoading,
    isFetching,
    isError,
    errorStatus,
    errorMessage,
    refetch,
  } = useNhuCauPhuHopBds(batDongSanId);

  const ownerId = batDongSan?.khachHangId ? String(batDongSan.khachHangId) : null;
  const isOwnerMismatch = Boolean(ownerId && ownerId !== String(id));
  const effectiveKhachHangId = ownerId || id;
  const listPath = `/admin/khach-hang/${effectiveKhachHangId}/bat-dong-san`;
  const ownerMatchingPath = `/admin/khach-hang/${effectiveKhachHangId}/bat-dong-san/${batDongSanId}/nhu-cau-phu-hop`;

  const handleBack = () => {
    if (!isOwnerMismatch && location.key !== 'default') {
      navigate(-1);
      return;
    }
    navigate(listPath);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={styles.page}>
      <NhuCauPhuHopBdsHeader
        khachHangId={effectiveKhachHangId}
        batDongSan={batDongSan}
        isInitialLoading={isInitialLoading}
        onBack={handleBack}
      />

      <div ref={tableRef} className={styles.tableAnchor}>
        <NhuCauPhuHopBdsTable
          batDongSan={batDongSan}
          isOwnerMismatch={isOwnerMismatch}
          items={items}
          page={page}
          pageSize={pageSize}
          sort={sort}
          totalElements={totalElements}
          totalPages={totalPages}
          isTableLoading={isTableLoading}
          isFetching={isFetching}
          isError={isError}
          errorStatus={errorStatus}
          errorMessage={errorMessage}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onSortChange={handleSortChange}
          onRetry={refetch}
          onBack={() => navigate(listPath)}
          onOpenOwnerRoute={() => navigate(ownerMatchingPath, { replace: true })}
        />
      </div>
    </div>
  );
}
