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

  const listPath = `/admin/khach-hang/${id}/bat-dong-san`;

  const handleBack = () => {
    if (location.key !== 'default') {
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
        khachHangId={id}
        batDongSan={batDongSan}
        isInitialLoading={isInitialLoading}
        onBack={handleBack}
      />

      <div ref={tableRef} className={styles.tableAnchor}>
        <NhuCauPhuHopBdsTable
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
        />
      </div>
    </div>
  );
}
