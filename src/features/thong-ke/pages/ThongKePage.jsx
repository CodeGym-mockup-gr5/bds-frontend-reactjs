import { useId, useRef } from 'react';
import ThongKeBarChart from '../components/ThongKeBarChart';
import ThongKeFilterCard from '../components/ThongKeFilterCard';
import ThongKeFormulaNote from '../components/ThongKeFormulaNote';
import ThongKeKpiGrid from '../components/ThongKeKpiGrid';
import ThongKeTransactionsTable from '../components/ThongKeTransactionsTable';
import useThongKe from '../hooks/useThongKe';
import styles from './ThongKePage.module.css';

export default function ThongKePage() {
  const titleId = useId();
  const tableRef = useRef(null);
  const {
    nam,
    thang,
    displayedPage,
    pageSize,
    yearOptions,
    soGiaoDichThanhCong,
    tongThuNhap,
    bieuDoTheoThang,
    items,
    totalElements,
    totalPages,
    tongGiaCaTrang,
    tongLoiNhuanTrang,
    tongGiaCaKy,
    tongLoiNhuanKy,
    isOverviewLoading,
    isBackgroundFetching,
    isOverviewError,
    isTableLoading,
    isTableFetching,
    isTableError,
    isCurrentMonthSelected,
    handleYearChange,
    handleMonthChange,
    handleGoToCurrentMonth,
    setPage,
    handleRetryOverview,
    handleRetryTable,
  } = useThongKe();

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showFormulaNote = !isOverviewLoading && !isOverviewError && soGiaoDichThanhCong > 0;

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <header className={styles.header}>
        <h1 id={titleId} className={styles.title}>
          Thống kê
        </h1>
        <p className={styles.description}>
          Theo dõi giao dịch và thu nhập của trung tâm theo tháng, năm.
        </p>
      </header>

      <ThongKeFilterCard
        nam={nam}
        thang={thang}
        yearOptions={yearOptions}
        isLoading={isOverviewLoading}
        isFetching={isBackgroundFetching}
        isError={isOverviewError}
        isCurrentMonthSelected={isCurrentMonthSelected}
        onYearChange={handleYearChange}
        onMonthChange={handleMonthChange}
        onGoToCurrentMonth={handleGoToCurrentMonth}
      />

      <ThongKeKpiGrid
        nam={nam}
        thang={thang}
        soGiaoDichThanhCong={soGiaoDichThanhCong}
        tongThuNhap={tongThuNhap}
        isLoading={isOverviewLoading}
        isFetching={isBackgroundFetching}
        isError={isOverviewError}
      />

      <ThongKeBarChart
        nam={nam}
        thang={thang}
        items={bieuDoTheoThang}
        isLoading={isOverviewLoading}
        isFetching={isBackgroundFetching}
        isError={isOverviewError}
        onSelectMonth={handleMonthChange}
        onRetry={handleRetryOverview}
      />

      <div ref={tableRef} className={styles.tableAnchor}>
        <ThongKeTransactionsTable
          nam={nam}
          thang={thang}
          items={items}
          displayedPage={displayedPage}
          pageSize={pageSize}
          totalElements={totalElements}
          totalPages={totalPages}
          tongGiaCaTrang={tongGiaCaTrang}
          tongLoiNhuanTrang={tongLoiNhuanTrang}
          tongGiaCaKy={tongGiaCaKy}
          tongLoiNhuanKy={tongLoiNhuanKy}
          isLoading={isTableLoading}
          isFetchingPage={isTableFetching}
          isOverviewError={isOverviewError}
          isError={isTableError}
          isCurrentMonthSelected={isCurrentMonthSelected}
          onPageChange={handlePageChange}
          onRetry={handleRetryTable}
          onGoToCurrentMonth={handleGoToCurrentMonth}
          onSelectFullYear={() => handleMonthChange('')}
        />
      </div>

      {showFormulaNote && <ThongKeFormulaNote thang={thang} />}
    </section>
  );
}
