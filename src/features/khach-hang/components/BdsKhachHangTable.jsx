import { Link } from 'react-router-dom';
import Pagination from '../../../components/Pagination';
import StatusBadge from '../../../components/StatusBadge';
import { formatArea, formatCurrency, formatNumber } from '../../../utils/format';
import {
  PAGE_SIZE_OPTIONS,
  formatLoaiBds,
  formatViTriHuong,
} from '../constants/batDongSanKhachHangConstants';
import {
  BdsKhachHangEmptyData,
  BdsKhachHangEmptySearch,
  BdsKhachHangError,
  BdsKhachHangInlineError,
  BdsKhachHangTableSkeleton,
} from './BdsKhachHangTableStates';
import styles from './BdsKhachHangTable.module.css';

function getHeaderStatusText(totalElements, isTableLoading, isError, hasData) {
  if (isError && !hasData) {
    return 'Tải dữ liệu thất bại';
  }
  if (isTableLoading) {
    return 'Đang tải danh sách...';
  }
  return `${formatNumber(totalElements) || '0'} bất động sản`;
}

function getRangeText(page, pageSize, itemCount, totalElements) {
  if (totalElements <= 0 || itemCount <= 0) {
    return '';
  }
  const from = page * pageSize + 1;
  const to = Math.min(from + itemCount - 1, totalElements);
  return `Hiển thị ${from}–${to} / ${totalElements} bất động sản`;
}

export default function BdsKhachHangTable({
  maKh,
  items,
  page,
  pageSize,
  totalElements,
  totalPages,
  appliedKeyword,
  isFiltered,
  isTableLoading,
  isFetching,
  isError,
  isNotFound,
  onPageChange,
  onPageSizeChange,
  onResetFilters,
  onRetry,
  onBackToList,
  onXemNhuCau,
}) {
  const hasData = items.length > 0;
  const showEmpty = !isTableLoading && !isError && !hasData;
  const showFullError = !isTableLoading && isError && !hasData;
  const showInlineError = !isTableLoading && isError && hasData;
  const showRows = !isTableLoading && hasData;

  return (
    <section className={styles.card} aria-label="Danh sách bất động sản">
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Danh sách bất động sản</h2>
        <span className={styles.headerMeta} role="status">
          {getHeaderStatusText(totalElements, isTableLoading, isError, hasData)}
        </span>
      </div>

      {showInlineError && <BdsKhachHangInlineError onRetry={onRetry} />}

      <div className={styles.scroller} aria-busy={isTableLoading}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Mã BĐS</th>
              <th>Loại BĐS</th>
              <th>Địa chỉ / Vị trí / Hướng</th>
              <th className={styles.alignRight}>Diện tích</th>
              <th className={styles.alignRight}>Giá tiền</th>
              <th>Ghi chú</th>
              <th>Tình trạng</th>
              <th className={styles.alignRight}>Nhu cầu phù hợp</th>
            </tr>
          </thead>

          {showRows && (
            <tbody className={isFetching ? styles.bodyUpdating : ''}>
              {items.map((item) => {
                const subLocation = formatViTriHuong(item.viTri, item.huong);
                const isSold = item.tinhTrang === 'DA_BAN';
                return (
                  <tr key={item.id}>
                    <td>
                      <Link to={`/bat-dong-san/${item.id}`} className={styles.codeLink}>
                        {item.maBds}
                      </Link>
                    </td>
                    <td className={styles.typeCell}>{formatLoaiBds(item.loaiBds)}</td>
                    <td className={styles.addressCell}>
                      <span className={styles.addressMain}>{item.diaChi || '—'}</span>
                      {subLocation && <span className={styles.addressSub}>{subLocation}</span>}
                    </td>
                    <td className={`${styles.alignRight} ${styles.areaCell}`}>
                      {formatArea(item.dienTich) || '—'}
                    </td>
                    <td className={`${styles.alignRight} ${styles.priceCell}`}>
                      {formatCurrency(item.gia) || '—'}
                    </td>
                    <td className={styles.noteCell}>{item.ghiChu || '—'}</td>
                    <td>
                      <StatusBadge tinhTrang={item.tinhTrang} className={styles.statusBadge} />
                    </td>
                    <td className={styles.alignRight}>
                      <button
                        type="button"
                        className={styles.demandButton}
                        disabled={isSold}
                        title={
                          isSold ? 'Bất động sản đã bán nên không lọc nhu cầu phù hợp' : undefined
                        }
                        onClick={() => onXemNhuCau(item)}
                      >
                        Xem nhu cầu
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>

        {isTableLoading && <BdsKhachHangTableSkeleton />}
      </div>

      {showFullError && (
        <BdsKhachHangError isNotFound={isNotFound} onRetry={onRetry} onBackToList={onBackToList} />
      )}

      {showEmpty &&
        (isFiltered ? (
          <BdsKhachHangEmptySearch
            maKh={maKh}
            appliedKeyword={appliedKeyword}
            onReset={onResetFilters}
          />
        ) : (
          <BdsKhachHangEmptyData />
        ))}

      {showRows && (
        <div className={styles.footer}>
          <p className={styles.rangeText} role="status">
            {getRangeText(page, pageSize, items.length, totalElements)}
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
      )}
    </section>
  );
}
