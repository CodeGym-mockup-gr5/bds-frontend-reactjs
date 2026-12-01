import { useId } from 'react';
import scrollToTop from '../../../utils/scrollUtils';
import ThongKeBarChart from '../components/ThongKeBarChart';
import ThongKeFilterCard from '../components/ThongKeFilterCard';
import ThongKeFormulaNote from '../components/ThongKeFormulaNote';
import ThongKeKpiGrid from '../components/ThongKeKpiGrid';
import ThongKeTransactionsTable from '../components/ThongKeTransactionsTable';
import useThongKe from '../hooks/useThongKe';
import styles from './ThongKePage.module.css';

export default function ThongKePage() {
  const titleId = useId();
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
    isLoading,
    isLoadingTable,
    isFetchingPage,
    isError,
    isCurrentMonthSelected,
    handleYearChange,
    handleMonthChange,
    handleGoToCurrentMonth,
    setPage,
    handleRetry,
  } = useThongKe();

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    scrollToTop();
  };

  const showFormulaNote = !isLoading && !isError && totalElements > 0;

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
        isLoading={isLoading}
        isError={isError}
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
        isLoading={isLoading}
        isError={isError}
      />

      <ThongKeBarChart
        nam={nam}
        thang={thang}
        items={bieuDoTheoThang}
        isLoading={isLoading}
        isError={isError}
        onSelectMonth={handleMonthChange}
        onRetry={handleRetry}
      />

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
        isLoading={isLoadingTable}
        isFetchingPage={isFetchingPage}
        isError={isError}
        isCurrentMonthSelected={isCurrentMonthSelected}
        onPageChange={handlePageChange}
        onGoToCurrentMonth={handleGoToCurrentMonth}
        onSelectFullYear={() => handleMonthChange('')}
      />

      {showFormulaNote && <ThongKeFormulaNote thang={thang} />}
    </section>
  );
}
