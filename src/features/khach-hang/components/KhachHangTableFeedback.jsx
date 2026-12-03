import Icon from '../../../components/Icon';
import Pagination from '../../../components/Pagination';
import { formatNumber } from '../../../utils/format';
import { PAGE_SIZE_OPTIONS } from '../constants/batDongSanKhachHangConstants';
import styles from './KhachHangTableFeedback.module.css';

const SKELETON_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5'];

const TONE_CLASSES = {
  neutral: '',
  error: styles.errorCircle,
  warning: styles.warningCircle,
};

export function formatTableCountStatus({
  totalElements,
  unitLabel,
  isTableLoading,
  isError,
  hasData,
}) {
  if (isError && !hasData) {
    return 'Tải dữ liệu thất bại';
  }
  if (isTableLoading) {
    return 'Đang tải danh sách...';
  }
  return `${formatNumber(totalElements) || '0'} ${unitLabel}`;
}

export function KhachHangInlineErrorBanner({ message, onRetry }) {
  return (
    <div className={styles.inlineErrorBanner} role="alert">
      <div className={styles.inlineErrorContent}>
        <Icon name="warning" size={18} />
        <span>{message || 'Không thể cập nhật dữ liệu mới. Đang giữ danh sách hiện có.'}</span>
      </div>
      <button type="button" className={styles.inlineRetryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}

export function KhachHangTableFooter({
  page,
  pageSize,
  itemCount,
  totalElements,
  totalPages,
  unitLabel,
  isFetching,
  onPageChange,
  onPageSizeChange,
}) {
  const from = totalElements > 0 && itemCount > 0 ? page * pageSize + 1 : 0;
  const to = from > 0 ? Math.min(from + itemCount - 1, totalElements) : 0;
  const rangeText = from > 0 ? `Hiển thị ${from}–${to} / ${totalElements} ${unitLabel}` : '';

  return (
    <div className={styles.footer}>
      <p className={styles.rangeText} role="status">
        {rangeText}
      </p>

      <div className={styles.paginationControls}>
        <select
          className={styles.pageSizeSelect}
          aria-label="Số dòng mỗi trang"
          value={pageSize}
          onChange={(event) => onPageSizeChange(event.target.value)}
          disabled={isFetching}
        >
          {PAGE_SIZE_OPTIONS.map((sizeOption) => (
            <option key={sizeOption} value={sizeOption}>
              {`${sizeOption} dòng / trang`}
            </option>
          ))}
        </select>

        <Pagination
          page={page + 1}
          totalPages={totalPages}
          onChange={(nextPage) => onPageChange(nextPage - 1)}
          disabled={isFetching}
        />
      </div>
    </div>
  );
}

export function KhachHangTableSkeleton({ columnWidths, ariaLabel, minWidth = 960 }) {
  return (
    <div
      className={styles.skeletonList}
      style={{ minWidth }}
      aria-busy="true"
      aria-label={ariaLabel}
    >
      {SKELETON_ROWS.map((rowKey) => (
        <div key={rowKey} className={styles.skeletonRow}>
          {columnWidths.map((column) => (
            <span key={column.key} className={styles.skeletonBar} style={{ width: column.width }} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function KhachHangTableStateBox({
  icon = 'warning',
  tone = 'neutral',
  role = undefined,
  title,
  description = '',
  children = null,
}) {
  const toneClass = TONE_CLASSES[tone] || '';
  return (
    <div className={styles.stateBox} role={role}>
      <div className={`${styles.stateIconCircle} ${toneClass}`.trim()}>
        <Icon name={icon} size={24} />
      </div>
      <h3 className={styles.stateTitle}>{title}</h3>
      {description && <p className={styles.stateDesc}>{description}</p>}
      {children}
    </div>
  );
}

export function KhachHangTableActionButton({ label, onClick }) {
  return (
    <button type="button" className={styles.stateButton} onClick={onClick}>
      {label}
    </button>
  );
}

export function KhachHangTableCard({
  ariaLabel,
  title,
  statusText = '',
  headerAction = null,
  showInlineError = false,
  inlineErrorMessage = '',
  onRetry,
  customBody = null,
  columns = [],
  minWidth = 960,
  alignTop = false,
  isTableLoading = false,
  isFetching = false,
  showRows = false,
  rows = null,
  skeleton = null,
  emptyOrErrorState = null,
  footerProps = null,
}) {
  const tableClassName = alignTop ? `${styles.table} ${styles.tableAlignTop}` : styles.table;

  return (
    <section className={styles.card} aria-label={ariaLabel}>
      <div className={styles.cardHeader}>
        <div className={styles.headerLeft}>
          <h2 className={styles.cardTitle}>{title}</h2>
          {statusText && (
            <span className={styles.headerMeta} role="status">
              {statusText}
            </span>
          )}
        </div>
        {headerAction}
      </div>

      {showInlineError && (
        <KhachHangInlineErrorBanner message={inlineErrorMessage} onRetry={onRetry} />
      )}

      {customBody || (
        <div className={styles.scroller} aria-busy={isTableLoading}>
          <table className={tableClassName} style={{ minWidth }}>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={column.alignRight ? styles.alignRight : undefined}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>

            {showRows && <tbody className={isFetching ? styles.bodyUpdating : ''}>{rows}</tbody>}
          </table>

          {isTableLoading && skeleton}
        </div>
      )}

      {emptyOrErrorState}

      {showRows && footerProps && (
        <KhachHangTableFooter
          page={footerProps.page}
          pageSize={footerProps.pageSize}
          itemCount={footerProps.itemCount}
          totalElements={footerProps.totalElements}
          totalPages={footerProps.totalPages}
          unitLabel={footerProps.unitLabel}
          isFetching={footerProps.isFetching}
          onPageChange={footerProps.onPageChange}
          onPageSizeChange={footerProps.onPageSizeChange}
        />
      )}
    </section>
  );
}
