import Pagination from '../../../components/Pagination';
import {
  formatMillionVnd,
  formatPercent,
  formatTransactionCount,
  formatTransactionDate,
  getTableRangeText,
} from '../utils/thongKeFormat';
import styles from './ThongKeTransactionsTable.module.css';

const SKELETON_ROWS = Array.from({ length: 8 }, (_, index) => `row-${index + 1}`);

function getPeriodTitle(nam, thang, totalElements) {
  const countText = `${formatTransactionCount(totalElements)} giao dịch`;
  if (thang !== null) {
    return `Tháng ${thang}/${nam} · ${countText}`;
  }
  return `Năm ${nam} · ${countText}`;
}

export default function ThongKeTransactionsTable({
  nam,
  thang,
  items,
  displayedPage,
  pageSize,
  totalElements,
  totalPages,
  tongGiaCaTrang,
  tongLoiNhuanTrang,
  isLoading,
  isFetchingPage,
  isError,
  isCurrentMonthSelected,
  onPageChange,
  onGoToCurrentMonth,
  onSelectFullYear,
}) {
  if (isError) {
    return (
      <section className={`${styles.card} ${styles.stateCard}`}>
        <p className={styles.stateDash}>—</p>
        <h2 className={styles.stateTitle}>Chưa có dữ liệu để hiển thị</h2>
        <p className={styles.stateText}>
          Bảng giao dịch sẽ được cập nhật sau khi tải lại thành công.
        </p>
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className={styles.card} aria-busy="true" aria-label="Đang tải chi tiết giao dịch">
        <div className={styles.header}>
          <h2 className={styles.title}>Đang tải chi tiết giao dịch</h2>
        </div>
        <div className={styles.skeletonList} aria-hidden="true">
          {SKELETON_ROWS.map((rowKey) => (
            <div key={rowKey} className={styles.skeletonRow} />
          ))}
        </div>
      </section>
    );
  }

  if (totalElements === 0 || items.length === 0) {
    const emptyText =
      thang !== null
        ? `Tháng ${thang}/${nam} chưa phát sinh dữ liệu. Hãy chọn tháng hoặc năm khác.`
        : `Năm ${nam} chưa phát sinh dữ liệu. Hãy chọn năm khác.`;

    return (
      <section className={`${styles.card} ${styles.stateCard}`}>
        <p className={styles.emptyZero}>0</p>
        <h2 className={styles.stateTitle}>Chưa có giao dịch thành công</h2>
        <p className={styles.stateText}>{emptyText}</p>
        {!isCurrentMonthSelected ? (
          <button type="button" className={styles.primaryButton} onClick={onGoToCurrentMonth}>
            Về tháng hiện tại
          </button>
        ) : (
          <button type="button" className={styles.primaryButton} onClick={onSelectFullYear}>
            {`Xem cả năm ${nam}`}
          </button>
        )}
      </section>
    );
  }

  return (
    <section className={styles.card} aria-label="Chi tiết giao dịch thành công">
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <h2 className={styles.title}>Chi tiết giao dịch thành công</h2>
          <p className={styles.subtitle}>
            Giá cả và lợi nhuận hiển thị theo triệu đồng. Tỷ lệ hoa hồng được nhập khi tạo hoặc sửa
            giao dịch.
          </p>
        </div>
        <span className={styles.headerMeta}>{getPeriodTitle(nam, thang, totalElements)}</span>
      </div>

      <div className={styles.scroller}>
        <table className={`${styles.table} ${isFetchingPage ? styles.tableUpdating : ''}`}>
          <thead>
            <tr>
              <th>Mã GD</th>
              <th>Ngày</th>
              <th>Vị trí BĐS</th>
              <th className={styles.alignRight}>Giá cả</th>
              <th className={styles.alignRight}>Hoa hồng</th>
              <th className={styles.alignRight}>Lợi nhuận</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className={styles.codeCell}>{item.maGiaoDich}</td>
                <td className={styles.dateCell}>{formatTransactionDate(item.ngayGiaoDich)}</td>
                <td title={item.diaChi || undefined}>{item.viTriBds}</td>
                <td className={`${styles.alignRight} ${styles.numCell}`}>
                  {formatMillionVnd(item.giaCa)}
                </td>
                <td className={`${styles.alignRight} ${styles.numCell}`}>
                  {formatPercent(item.tyLeHoaHong)}
                </td>
                <td className={`${styles.alignRight} ${styles.profitCell}`}>
                  {formatMillionVnd(item.loiNhuan)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className={styles.summaryRow}>
              <td colSpan={3} className={styles.summaryLabel}>
                {totalPages > 1 ? 'Tổng trang' : 'Tổng'}
              </td>
              <td className={`${styles.alignRight} ${styles.numCell}`}>
                {formatMillionVnd(tongGiaCaTrang)}
              </td>
              <td className={`${styles.alignRight} ${styles.numCell}`}>—</td>
              <td className={`${styles.alignRight} ${styles.summaryProfitCell}`}>
                {formatMillionVnd(tongLoiNhuanTrang)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className={styles.footer}>
        <p className={styles.rangeText} role="status">
          {getTableRangeText(displayedPage, pageSize, items.length, totalElements)}
        </p>

        <div className={styles.paginationGroup}>
          <span className={styles.pageSizeLabel}>{`${pageSize} dòng / trang`}</span>
          <Pagination
            page={displayedPage + 1}
            totalPages={totalPages}
            onChange={(nextPage) => onPageChange(nextPage - 1)}
            disabled={isFetchingPage}
          />
        </div>
      </div>
    </section>
  );
}
