import { Link } from 'react-router-dom';
import StatusBadge from '../../../components/StatusBadge';
import { formatArea, formatCurrency } from '../../../utils/format';
import { formatLoaiBds, formatViTriHuong } from '../constants/batDongSanKhachHangConstants';
import {
  BdsKhachHangEmptyData,
  BdsKhachHangEmptySearch,
  BdsKhachHangError,
  BdsKhachHangTableSkeleton,
} from './BdsKhachHangTableStates';
import { KhachHangTableCard, formatTableCountStatus } from './KhachHangTableFeedback';
import styles from './BdsKhachHangTable.module.css';

const COLUMNS = [
  { key: 'maBds', label: 'Mã BĐS' },
  { key: 'loaiBds', label: 'Loại BĐS' },
  { key: 'diaChi', label: 'Địa chỉ / Vị trí / Hướng' },
  { key: 'dienTich', label: 'Diện tích', alignRight: true },
  { key: 'gia', label: 'Giá tiền', alignRight: true },
  { key: 'ghiChu', label: 'Ghi chú' },
  { key: 'tinhTrang', label: 'Tình trạng' },
  { key: 'nhuCauPhuHop', label: 'Nhu cầu phù hợp', alignRight: true },
];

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

  let emptyOrErrorState = null;
  if (showFullError) {
    emptyOrErrorState = (
      <BdsKhachHangError isNotFound={isNotFound} onRetry={onRetry} onBackToList={onBackToList} />
    );
  } else if (showEmpty) {
    emptyOrErrorState = isFiltered ? (
      <BdsKhachHangEmptySearch
        maKh={maKh}
        appliedKeyword={appliedKeyword}
        onReset={onResetFilters}
      />
    ) : (
      <BdsKhachHangEmptyData />
    );
  }

  const rows = items.map((item) => {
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
            title={isSold ? 'Bất động sản đã bán nên không lọc nhu cầu phù hợp' : undefined}
            onClick={() => onXemNhuCau(item)}
          >
            Xem nhu cầu
          </button>
        </td>
      </tr>
    );
  });

  return (
    <KhachHangTableCard
      ariaLabel="Danh sách bất động sản"
      title="Danh sách bất động sản"
      statusText={formatTableCountStatus({
        totalElements,
        unitLabel: 'bất động sản',
        isTableLoading,
        isError,
        hasData,
      })}
      showInlineError={showInlineError}
      onRetry={onRetry}
      columns={COLUMNS}
      isTableLoading={isTableLoading}
      isFetching={isFetching}
      showRows={showRows}
      rows={rows}
      skeleton={<BdsKhachHangTableSkeleton />}
      emptyOrErrorState={emptyOrErrorState}
      footerProps={{
        page,
        pageSize,
        itemCount: items.length,
        totalElements,
        totalPages,
        unitLabel: 'bất động sản',
        isFetching,
        onPageChange,
        onPageSizeChange,
      }}
    />
  );
}
