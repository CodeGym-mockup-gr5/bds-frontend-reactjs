import { Link } from 'react-router-dom';
import {
  formatDienTichRange,
  formatGhiChu,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatViTri,
} from '../../nhu-cau/utils/nhuCauFormat';
import {
  NHU_CAU_PHU_HOP_SORT_OPTIONS,
  TIEU_CHI_LABELS,
  formatLoaiBds,
} from '../constants/batDongSanKhachHangConstants';
import { KhachHangTableCard, formatTableCountStatus } from './KhachHangTableFeedback';
import {
  NhuCauPhuHopBdsEmpty,
  NhuCauPhuHopBdsError,
  NhuCauPhuHopBdsOwnerMismatch,
  NhuCauPhuHopBdsSkeleton,
} from './NhuCauPhuHopBdsStates';
import styles from './NhuCauPhuHopBdsTable.module.css';

const COLUMNS = [
  { key: 'maNc', label: 'Mã NC' },
  { key: 'khachHang', label: 'Khách hàng' },
  { key: 'loaiBds', label: 'Loại BĐS' },
  { key: 'viTri', label: 'Vị trí' },
  { key: 'dienTich', label: 'Diện tích', alignRight: true },
  { key: 'gia', label: 'Ngân sách', alignRight: true },
  { key: 'ghiChu', label: 'Ghi chú' },
  { key: 'diem', label: 'Điểm phù hợp & Lý do' },
];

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

  let emptyOrErrorState = null;
  if (showFullError) {
    emptyOrErrorState = (
      <NhuCauPhuHopBdsError
        errorStatus={errorStatus}
        errorMessage={errorMessage}
        onRetry={onRetry}
        onBack={onBack}
      />
    );
  } else if (showEmpty) {
    emptyOrErrorState = <NhuCauPhuHopBdsEmpty onBack={onBack} />;
  }

  const sortSelect = (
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
  );

  const rows = items.map((item) => {
    const { nhuCau, diemPhuHop, lyDo = [] } = item;
    const priceTooltip = formatKhoangGiaDayDu(nhuCau.giaMin, nhuCau.giaMax);
    return (
      <tr key={nhuCau.id}>
        <td className={styles.codeCell}>{nhuCau.maNc}</td>
        <td>
          <Link to={`/admin/khach-hang/${nhuCau.khachHangId}`} className={styles.khLink}>
            {nhuCau.tenKhachHang || '—'}
          </Link>
          {nhuCau.maKh && <span className={styles.khCode}>{nhuCau.maKh}</span>}
        </td>
        <td className={styles.nowrapCell}>{formatLoaiBds(nhuCau.loaiBds)}</td>
        <td className={styles.nowrapCell}>{formatViTri(nhuCau.viTri)}</td>
        <td className={`${styles.alignRight} ${styles.numericCell}`}>
          {formatDienTichRange(nhuCau.dienTichMin, nhuCau.dienTichMax)}
        </td>
        <td className={`${styles.alignRight} ${styles.priceCell}`} title={priceTooltip}>
          {formatKhoangGia(nhuCau.giaMin, nhuCau.giaMax)}
        </td>
        <td className={styles.noteCell}>{formatGhiChu(nhuCau.ghiChu)}</td>
        <td className={styles.scoreCell}>
          <span className={getScoreBadgeClass(diemPhuHop)}>{`${diemPhuHop}/100 điểm`}</span>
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
  });

  return (
    <KhachHangTableCard
      ariaLabel="Danh sách nhu cầu phù hợp"
      title="Danh sách nhu cầu phù hợp"
      statusText={
        isOwnerMismatch
          ? ''
          : formatTableCountStatus({
              totalElements,
              unitLabel: 'nhu cầu phù hợp',
              isTableLoading,
              isError,
              hasData,
            })
      }
      headerAction={sortSelect}
      showInlineError={showInlineError}
      inlineErrorMessage={errorMessage}
      onRetry={onRetry}
      customBody={
        isOwnerMismatch ? (
          <NhuCauPhuHopBdsOwnerMismatch
            batDongSan={batDongSan}
            onOpenOwnerRoute={onOpenOwnerRoute}
            onBack={onBack}
          />
        ) : null
      }
      columns={COLUMNS}
      alignTop
      isTableLoading={isTableLoading}
      isFetching={isFetching}
      showRows={showRows}
      rows={rows}
      skeleton={<NhuCauPhuHopBdsSkeleton />}
      emptyOrErrorState={emptyOrErrorState}
      footerProps={{
        page,
        pageSize,
        itemCount: items.length,
        totalElements,
        totalPages,
        unitLabel: 'nhu cầu phù hợp',
        isFetching,
        onPageChange,
        onPageSizeChange,
      }}
    />
  );
}
