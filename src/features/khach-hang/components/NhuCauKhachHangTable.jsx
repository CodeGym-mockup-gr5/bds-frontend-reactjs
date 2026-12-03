import Icon from '../../../components/Icon';
import Pagination from '../../../components/Pagination';
import { formatNumber } from '../../../utils/format';
import NhuCauStatusBadge from '../../nhu-cau/components/NhuCauStatusBadge';
import {
  formatDienTichRange,
  formatGhiChu,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatViTri,
} from '../../nhu-cau/utils/nhuCauFormat';
import { PAGE_SIZE_OPTIONS, formatLoaiBds } from '../constants/batDongSanKhachHangConstants';
import styles from './NhuCauKhachHangTable.module.css';

const SKELETON_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5'];

function getHeaderStatus(totalElements, isAdmin, isTableLoading, isError, hasData) {
  if (isError && !hasData) {
    return 'Tải dữ liệu thất bại';
  }
  if (isTableLoading) {
    return 'Đang tải danh sách...';
  }
  const unit = isAdmin ? 'nhu cầu' : 'nhu cầu đã duyệt';
  return `${formatNumber(totalElements) || '0'} ${unit}`;
}

function getRangeText(page, pageSize, itemCount, totalElements, isAdmin) {
  if (totalElements <= 0 || itemCount <= 0) {
    return '';
  }
  const from = page * pageSize + 1;
  const to = Math.min(from + itemCount - 1, totalElements);
  const unit = isAdmin ? 'nhu cầu' : 'nhu cầu đã duyệt';
  return `Hiển thị ${from}–${to} / ${totalElements} ${unit}`;
}

function NhuCauKhachHangSkeleton() {
  return (
    <div
      className={styles.skeletonList}
      aria-busy="true"
      aria-label="Đang tải danh sách nhu cầu của khách hàng"
    >
      {SKELETON_ROWS.map((rowKey) => (
        <div key={rowKey} className={styles.skeletonRow}>
          <span className={`${styles.skeletonBar} ${styles.skCode}`} />
          <span className={`${styles.skeletonBar} ${styles.skSmall}`} />
          <span className={`${styles.skeletonBar} ${styles.skSmall}`} />
          <span className={`${styles.skeletonBar} ${styles.skMedium}`} />
          <span className={`${styles.skeletonBar} ${styles.skMedium}`} />
          <span className={`${styles.skeletonBar} ${styles.skNote}`} />
          <span className={`${styles.skeletonBar} ${styles.skSmall}`} />
        </div>
      ))}
    </div>
  );
}

function NhuCauKhachHangError({ errorStatus, errorMessage, onRetry, onBackToList }) {
  const isNotFound = errorStatus === 404;
  const isForbidden = errorStatus === 401 || errorStatus === 403;

  let title = 'Không thể tải danh sách nhu cầu';
  let desc = errorMessage || 'Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.';

  if (isNotFound) {
    title = errorMessage || 'Không tìm thấy khách hàng';
    desc = 'Hồ sơ khách hàng không tồn tại hoặc đã bị xóa khỏi hệ thống.';
  } else if (isForbidden) {
    title = 'Không có quyền truy cập';
    desc = errorMessage || 'Bạn không có quyền xem danh sách nhu cầu của khách hàng này.';
  }

  return (
    <div className={styles.stateBox} role="alert">
      <div className={`${styles.stateIconCircle} ${styles.errorCircle}`}>
        <Icon name="warning" size={24} />
      </div>
      <h3 className={styles.stateTitle}>{title}</h3>
      <p className={styles.stateDesc}>{desc}</p>
      {isNotFound || isForbidden ? (
        <button type="button" className={styles.stateButton} onClick={onBackToList}>
          Quay lại danh sách Khách hàng
        </button>
      ) : (
        <button type="button" className={styles.stateButton} onClick={onRetry}>
          Thử lại
        </button>
      )}
    </div>
  );
}

export default function NhuCauKhachHangTable({
  maKh,
  isAdmin,
  items,
  page,
  pageSize,
  totalElements,
  totalPages,
  isFiltered,
  isTableLoading,
  isFetching,
  isError,
  errorStatus,
  errorMessage,
  onPageChange,
  onPageSizeChange,
  onResetFilters,
  onRetry,
  onBackToList,
}) {
  const hasData = items.length > 0;
  const showEmpty = !isTableLoading && !isError && !hasData;
  const showFullError = !isTableLoading && isError && !hasData;
  const showInlineError = !isTableLoading && isError && hasData;
  const showRows = !isTableLoading && hasData;
  const ownerCode = maKh || 'khách hàng';

  return (
    <section className={styles.card} aria-label="Danh sách nhu cầu của khách hàng">
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Danh sách nhu cầu</h2>
        <span className={styles.headerMeta} role="status">
          {getHeaderStatus(totalElements, isAdmin, isTableLoading, isError, hasData)}
        </span>
      </div>

      {showInlineError && (
        <div className={styles.inlineErrorBanner} role="alert">
          <div className={styles.inlineErrorContent}>
            <Icon name="warning" size={18} />
            <span>
              {errorMessage || 'Không thể cập nhật dữ liệu mới. Đang giữ danh sách hiện có.'}
            </span>
          </div>
          <button type="button" className={styles.inlineRetryButton} onClick={onRetry}>
            Thử lại
          </button>
        </div>
      )}

      <div className={styles.scroller} aria-busy={isTableLoading}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Mã NC</th>
              <th>Loại BĐS</th>
              <th>Vị trí</th>
              <th className={styles.alignRight}>Diện tích</th>
              <th className={styles.alignRight}>Ngân sách</th>
              <th>Ghi chú</th>
              <th>Trạng thái</th>
            </tr>
          </thead>

          {showRows && (
            <tbody className={isFetching ? styles.bodyUpdating : ''}>
              {items.map((nhuCau) => {
                const priceTooltip = formatKhoangGiaDayDu(nhuCau.giaMin, nhuCau.giaMax);
                const reasonText =
                  nhuCau.trangThai === 'TU_CHOI' && typeof nhuCau.lyDoTuChoi === 'string'
                    ? nhuCau.lyDoTuChoi.trim()
                    : '';

                return (
                  <tr key={nhuCau.id}>
                    <td className={styles.codeCell}>{nhuCau.maNc}</td>
                    <td className={styles.nowrapCell}>{formatLoaiBds(nhuCau.loaiBds)}</td>
                    <td className={styles.nowrapCell}>{formatViTri(nhuCau.viTri)}</td>
                    <td className={`${styles.alignRight} ${styles.numericCell}`}>
                      {formatDienTichRange(nhuCau.dienTichMin, nhuCau.dienTichMax)}
                    </td>
                    <td className={`${styles.alignRight} ${styles.priceCell}`} title={priceTooltip}>
                      {formatKhoangGia(nhuCau.giaMin, nhuCau.giaMax)}
                    </td>
                    <td className={styles.noteCell}>{formatGhiChu(nhuCau.ghiChu)}</td>
                    <td>
                      <NhuCauStatusBadge trangThai={nhuCau.trangThai} />
                      {reasonText && (
                        <p className={styles.rejectReason}>{`Lý do: ${reasonText}`}</p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>

        {isTableLoading && <NhuCauKhachHangSkeleton />}
      </div>

      {showFullError && (
        <NhuCauKhachHangError
          errorStatus={errorStatus}
          errorMessage={errorMessage}
          onRetry={onRetry}
          onBackToList={onBackToList}
        />
      )}

      {showEmpty && (
        <div className={styles.stateBox} role="status">
          <div className={styles.stateIconCircle}>
            <Icon name="search" size={24} />
          </div>
          <h3 className={styles.stateTitle}>
            {isFiltered ? 'Không tìm thấy thông tin.' : 'Khách hàng chưa có nhu cầu'}
          </h3>
          <p className={styles.stateDesc}>
            {isFiltered
              ? `Không có nhu cầu phù hợp với bộ lọc trong danh sách của ${ownerCode}.`
              : `Hiện chưa có ${isAdmin ? 'nhu cầu mua' : 'nhu cầu đã duyệt'} nào được ghi nhận cho ${ownerCode}.`}
          </p>
          {isFiltered && (
            <button type="button" className={styles.stateButton} onClick={onResetFilters}>
              Xóa bộ lọc
            </button>
          )}
        </div>
      )}

      {showRows && (
        <div className={styles.footer}>
          <p className={styles.rangeText} role="status">
            {getRangeText(page, pageSize, items.length, totalElements, isAdmin)}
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
