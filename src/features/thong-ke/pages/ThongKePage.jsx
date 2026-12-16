import { useId, useRef } from 'react';
import ThongKeBarChart from '../components/ThongKeBarChart';
import ThongKeFilterCard from '../components/ThongKeFilterCard';
import ThongKeFormulaNote from '../components/ThongKeFormulaNote';
import ThongKeKpiGrid from '../components/ThongKeKpiGrid';
import ThongKeNhanVienTable from '../components/ThongKeNhanVienTable';
import ThongKeSoSanhNam from '../components/ThongKeSoSanhNam';
import ThongKeTransactionsTable from '../components/ThongKeTransactionsTable';
import ThongKeXuatBaoCao from '../components/ThongKeXuatBaoCao';
import useSoSanhNam from '../hooks/useSoSanhNam';
import useThongKe from '../hooks/useThongKe';
import useThongKeNhanVien from '../hooks/useThongKeNhanVien';
import { getPeriodLabel } from '../utils/thongKeFormat';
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
    kyTruoc,
    phanTramSoGiaoDich,
    phanTramThuNhap,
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
  const soSanh = useSoSanhNam(yearOptions);
  const nhanVien = useThongKeNhanVien(nam, thang);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showFormulaNote = !isOverviewLoading && !isOverviewError && soGiaoDichThanhCong > 0;

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <header className={styles.header}>
        <div className={styles.headingGroup}>
          <h1 id={titleId} className={styles.title}>
            Thống kê
          </h1>
          <p className={styles.description}>
            Theo dõi giao dịch và thu nhập của trung tâm theo tháng, năm.
          </p>
        </div>
        <ThongKeXuatBaoCao
          periodLabel={getPeriodLabel(nam, thang)}
          disabled={isOverviewLoading || isOverviewError}
          nam={nam}
          thang={thang}
          namA={soSanh.namA}
          namB={soSanh.namB}
          tongQuan={{
            soGiaoDichThanhCong,
            tongThuNhap,
            kyTruoc,
            phanTramSoGiaoDich,
            phanTramThuNhap,
          }}
        />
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
        phanTramSoGiaoDich={phanTramSoGiaoDich}
        phanTramThuNhap={phanTramThuNhap}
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

      <ThongKeSoSanhNam soSanh={soSanh} />

      <ThongKeNhanVienTable nam={nam} thang={thang} nhanVien={nhanVien} />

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
