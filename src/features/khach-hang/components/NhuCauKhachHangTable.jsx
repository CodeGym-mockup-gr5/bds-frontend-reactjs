import NhuCauStatusBadge from '../../nhu-cau/components/NhuCauStatusBadge';
import {
  formatDienTichRange,
  formatGhiChu,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatViTri,
} from '../../nhu-cau/utils/nhuCauFormat';
import { formatLoaiBds } from '../constants/batDongSanKhachHangConstants';
import {
  KhachHangTableActionButton,
  KhachHangTableCard,
  KhachHangTableSkeleton,
  KhachHangTableStateBox,
  formatTableCountStatus,
} from './KhachHangTableFeedback';
import styles from './NhuCauKhachHangTable.module.css';
import XemGoiYButton from './XemGoiYButton';

const COLUMNS = [
  { key: 'maNc', label: 'Mã NC' },
  { key: 'loaiBds', label: 'Loại BĐS' },
  { key: 'viTri', label: 'Vị trí' },
  { key: 'dienTich', label: 'Diện tích', alignRight: true },
  { key: 'gia', label: 'Ngân sách', alignRight: true },
  { key: 'ghiChu', label: 'Ghi chú' },
  { key: 'trangThai', label: 'Trạng thái' },
  { key: 'thaoTac', label: 'Gợi ý BĐS' },
];

const TABLE_MIN_WIDTH = 900;

const NHU_CAU_SKELETON_COLUMNS = [
  { key: 'code', width: '64px' },
  { key: 'type', width: '72px' },
  { key: 'location', width: '72px' },
  { key: 'area', width: '112px' },
  { key: 'budget', width: '112px' },
  { key: 'note', width: '150px' },
  { key: 'status', width: '72px' },
  { key: 'action', width: '64px' },
];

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
  onViewGoiY,
}) {
  const hasData = items.length > 0;
  const showEmpty = !isTableLoading && !isError && !hasData;
  const showFullError = !isTableLoading && isError && !hasData;
  const showInlineError = !isTableLoading && isError && hasData;
  const showRows = !isTableLoading && hasData;
  const ownerCode = maKh || 'khách hàng';
  const unitLabel = isAdmin ? 'nhu cầu' : 'nhu cầu đã duyệt';

  let emptyOrErrorState = null;
  if (showFullError) {
    const isNotFound = errorStatus === 404;
    const isForbidden = errorStatus === 401 || errorStatus === 403;
    let errorTitle = 'Không thể tải danh sách nhu cầu';
    let errorDesc = errorMessage || 'Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.';
    if (isNotFound) {
      errorTitle = errorMessage || 'Không tìm thấy khách hàng';
      errorDesc = 'Hồ sơ khách hàng không tồn tại hoặc đã bị xóa khỏi hệ thống.';
    } else if (isForbidden) {
      errorTitle = 'Không có quyền truy cập';
      errorDesc = errorMessage || 'Bạn không có quyền xem danh sách nhu cầu của khách hàng này.';
    }
    emptyOrErrorState = (
      <KhachHangTableStateBox
        icon="warning"
        tone="error"
        role="alert"
        title={errorTitle}
        description={errorDesc}
      >
        {isNotFound || isForbidden ? (
          <KhachHangTableActionButton
            label="Quay lại danh sách Khách hàng"
            onClick={onBackToList}
          />
        ) : (
          <KhachHangTableActionButton label="Thử lại" onClick={onRetry} />
        )}
      </KhachHangTableStateBox>
    );
  } else if (showEmpty) {
    emptyOrErrorState = (
      <KhachHangTableStateBox
        icon="search"
        role="status"
        title={isFiltered ? 'Không tìm thấy thông tin.' : 'Khách hàng chưa có nhu cầu'}
        description={
          isFiltered
            ? `Không có nhu cầu phù hợp với bộ lọc trong danh sách của ${ownerCode}.`
            : `Hiện chưa có ${isAdmin ? 'nhu cầu mua' : 'nhu cầu đã duyệt'} nào được ghi nhận cho ${ownerCode}.`
        }
      >
        {isFiltered && <KhachHangTableActionButton label="Xóa bộ lọc" onClick={onResetFilters} />}
      </KhachHangTableStateBox>
    );
  }

  const rows = items.map((nhuCau) => {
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
          {reasonText && <p className={styles.rejectReason}>{`Lý do: ${reasonText}`}</p>}
        </td>
        <td>
          <XemGoiYButton nhuCau={nhuCau} onClick={onViewGoiY} />
        </td>
      </tr>
    );
  });

  return (
    <KhachHangTableCard
      ariaLabel="Danh sách nhu cầu của khách hàng"
      title="Danh sách nhu cầu"
      statusText={formatTableCountStatus({
        totalElements,
        unitLabel,
        isTableLoading,
        isError,
        hasData,
      })}
      showInlineError={showInlineError}
      inlineErrorMessage={errorMessage}
      onRetry={onRetry}
      columns={COLUMNS}
      minWidth={TABLE_MIN_WIDTH}
      isTableLoading={isTableLoading}
      isFetching={isFetching}
      showRows={showRows}
      rows={rows}
      skeleton={
        <KhachHangTableSkeleton
          columnWidths={NHU_CAU_SKELETON_COLUMNS}
          minWidth={TABLE_MIN_WIDTH}
          ariaLabel="Đang tải danh sách nhu cầu của khách hàng"
        />
      }
      emptyOrErrorState={emptyOrErrorState}
      footerProps={{
        page,
        pageSize,
        itemCount: items.length,
        totalElements,
        totalPages,
        unitLabel,
        isFetching,
        onPageChange,
        onPageSizeChange,
      }}
    />
  );
}
