import { Link } from 'react-router-dom';
import Pagination from '../../../components/Pagination';
import { formatNumber } from '../../../utils/format';
import {
  formatDienTichRange,
  formatGhiChu,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatViTri,
} from '../../nhu-cau/utils/nhuCauFormat';
import {
  NHU_CAU_PHU_HOP_SORT_OPTIONS,
  PAGE_SIZE_OPTIONS,
  TIEU_CHI_LABELS,
  formatLoaiBds,
} from '../constants/batDongSanKhachHangConstants';
import {
  NhuCauPhuHopBdsEmpty,
  NhuCauPhuHopBdsError,
  NhuCauPhuHopBdsInlineError,
  NhuCauPhuHopBdsOwnerMismatch,
  NhuCauPhuHopBdsSkeleton,
} from './NhuCauPhuHopBdsStates';
import styles from './NhuCauPhuHopBdsTable.module.css';

function getHeaderStatus(totalElements, isTableLoading, isError, hasData) {
  if (isError && !hasData) {
    return 'Tải dữ liệu thất bại';
  }
  if (isTableLoading) {
    return 'Đang tải danh sách...';
  }
  return `${formatNumber(totalElements) || '0'} nhu cầu phù hợp`;
}

function getRangeText(page, pageSize, itemCount, totalElements) {
  if (totalElements <= 0 || itemCount <= 0) {
    return '';
  }
  const from = page * pageSize + 1;
  const to = Math.min(from + itemCount - 1, totalElements);
  return `Hiển thị ${from}–${to} / ${totalElements} nhu cầu phù hợp`;
}

function getScoreBadgeClass(score) {
  if (score >= 85) {
    return `${styles.scoreBadge} ${styles.scoreHigh}`;
  }
  return styles.scoreBadge;
}

export default function NhuCauPhuHopBdsTable({
  batDongSan,
  isOwnerMismatch = false,
  items,
  page,
  pageSize,
  sort,
  totalElements,
  totalPages,
  isTableLoading,
  isFetching,
  isError,
  errorStatus,
  errorMessage,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onRetry,
  onBack,
  onOpenOwnerRoute,
}) {
  const hasData = items.length > 0;
  const showEmpty = !isOwnerMismatch && !isTableLoading && !isError && !hasData;
  const showFullError = !isOwnerMismatch && !isTableLoading && isError && !hasData;
  const showInlineError = !isOwnerMismatch && !isTableLoading && isError && hasData;
  const showRows = !isOwnerMismatch && !isTableLoading && hasData;

  return (
    <section className={styles.card} aria-label="Danh sách nhu cầu phù hợp">
      <div className={styles.cardHeader}>
        <div className={styles.headerLeft}>
          <h2 className={styles.cardTitle}>Danh sách nhu cầu phù hợp</h2>
          {!isOwnerMismatch && (
            <span className={styles.headerMeta} role="status">
              {getHeaderStatus(totalElements, isTableLoading, isError, hasData)}
            </span>
          )}
        </div>

        <select
          className={styles.sortSelect}
          aria-label="Sắp xếp nhu cầu phù hợp"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
          disabled={isOwnerMismatch || isTableLoading || showFullError}
        >
          {NHU_CAU_PHU_HOP_SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {showInlineError && (
        <NhuCauPhuHopBdsInlineError errorMessage={errorMessage} onRetry={onRetry} />
      )}

      {isOwnerMismatch ? (
        <NhuCauPhuHopBdsOwnerMismatch
          batDongSan={batDongSan}
          onOpenOwnerRoute={onOpenOwnerRoute}
          onBack={onBack}
        />
      ) : (
        <div className={styles.scroller} aria-busy={isTableLoading}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Mã NC</th>
                <th>Khách hàng</th>
                <th>Loại BĐS</th>
                <th>Vị trí</th>
                <th className={styles.alignRight}>Diện tích</th>
                <th className={styles.alignRight}>Ngân sách</th>
                <th>Ghi chú</th>
                <th>Điểm phù hợp &amp; Lý do</th>
              </tr>
            </thead>

            {showRows && (
              <tbody className={isFetching ? styles.bodyUpdating : ''}>
                {items.map((item) => {
                  const { nhuCau, diemPhuHop, lyDo = [] } = item;
                  const priceTooltip = formatKhoangGiaDayDu(nhuCau.giaMin, nhuCau.giaMax);
                  return (
                    <tr key={nhuCau.id}>
                      <td className={styles.codeCell}>{nhuCau.maNc}</td>
                      <td>
                        <Link
                          to={`/admin/khach-hang/${nhuCau.khachHangId}`}
                          className={styles.khLink}
                        >
                          {nhuCau.tenKhachHang || '—'}
                        </Link>
                        {nhuCau.maKh && <span className={styles.khCode}>{nhuCau.maKh}</span>}
                      </td>
                      <td className={styles.nowrapCell}>{formatLoaiBds(nhuCau.loaiBds)}</td>
                      <td className={styles.nowrapCell}>{formatViTri(nhuCau.viTri)}</td>
                      <td className={`${styles.alignRight} ${styles.numericCell}`}>
                        {formatDienTichRange(nhuCau.dienTichMin, nhuCau.dienTichMax)}
                      </td>
                      <td
                        className={`${styles.alignRight} ${styles.priceCell}`}
                        title={priceTooltip}
                      >
                        {formatKhoangGia(nhuCau.giaMin, nhuCau.giaMax)}
                      </td>
                      <td className={styles.noteCell}>{formatGhiChu(nhuCau.ghiChu)}</td>
                      <td className={styles.scoreCell}>
                        <span className={getScoreBadgeClass(diemPhuHop)}>
                          {`${diemPhuHop}/100 điểm`}
                        </span>
                        {lyDo.length > 0 && (
                          <ul className={styles.reasonList}>
                            {lyDo.map((reason) => {
                              const label = TIEU_CHI_LABELS[reason.tieuChi] || reason.tieuChi;
                              return (
                                <li key={reason.tieuChi} className={styles.reasonItem}>
                                  <span className={styles.reasonMetric}>
                                    {`${label} (${reason.diem}/${reason.diemToiDa}):`}
                                  </span>{' '}
                                  <span>{reason.moTa}</span>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            )}
          </table>

          {isTableLoading && <NhuCauPhuHopBdsSkeleton />}
        </div>
      )}

      {showFullError && (
        <NhuCauPhuHopBdsError
          errorStatus={errorStatus}
          errorMessage={errorMessage}
          onRetry={onRetry}
          onBack={onBack}
        />
      )}

      {showEmpty && <NhuCauPhuHopBdsEmpty onBack={onBack} />}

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
