import { Fragment } from 'react';
import TableActionButton from '../../../components/TableActionButton';
import { EMPTY_TEXT, TRANG_THAI_NHU_CAU } from '../constants/nhuCauOptions';
import {
  formatDienTichRange,
  formatGhiChu,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatLoaiBds,
  formatViTri,
} from '../utils/nhuCauFormat';
import NhuCauStatusBadge from './NhuCauStatusBadge';
import styles from './NhuCauNoiBoTable.module.css';

const COLUMNS = [
  { key: 'maNc', label: 'Mã NC' },
  { key: 'khachHang', label: 'Khách hàng' },
  { key: 'loaiBds', label: 'Loại BĐS' },
  { key: 'viTri', label: 'Vị trí' },
  { key: 'dienTich', label: 'Diện tích', numeric: true },
  { key: 'gia', label: 'Khoảng giá', numeric: true },
  { key: 'ghiChu', label: 'Ghi chú' },
  { key: 'trangThai', label: 'Trạng thái' },
];

const ACTION_COLUMN = { key: 'thaoTac', label: 'Thao tác' };

function NhuCauActions({ nhuCau, onDuyet, onTuChoi }) {
  const isChoDuyet = nhuCau.trangThai === TRANG_THAI_NHU_CAU.CHO_DUYET;
  if (!isChoDuyet && nhuCau.trangThai !== TRANG_THAI_NHU_CAU.DA_DUYET) return null;
  return (
    <div className={styles.actions}>
      {isChoDuyet && (
        <TableActionButton
          icon="check"
          label="Duyệt"
          onClick={() => onDuyet(nhuCau)}
          ariaLabel={`Duyệt nhu cầu ${nhuCau.maNc}`}
        />
      )}
      <TableActionButton
        icon="close"
        label="Từ chối"
        variant="danger"
        onClick={() => onTuChoi(nhuCau)}
        ariaLabel={`Từ chối nhu cầu ${nhuCau.maNc}`}
      />
    </div>
  );
}

function NhuCauRow({ nhuCau, canManage, hasLyDo, onDuyet, onTuChoi }) {
  const ghiChu = formatGhiChu(nhuCau.ghiChu);
  const hasGhiChu = ghiChu !== EMPTY_TEXT;
  const rowClass = hasLyDo ? `${styles.tr} ${styles.trWithReason}` : styles.tr;

  return (
    <tr className={rowClass}>
      <td className={`${styles.td} ${styles.codeCell}`}>{nhuCau.maNc}</td>
      <td className={styles.td}>
        <span className={styles.customerName}>{nhuCau.tenKhachHang}</span>
        <span className={styles.customerCode}>{nhuCau.maKh}</span>
      </td>
      <td className={styles.td}>{formatLoaiBds(nhuCau.loaiBds)}</td>
      <td className={styles.td}>{formatViTri(nhuCau.viTri)}</td>
      <td className={`${styles.td} ${styles.numeric}`}>
        {formatDienTichRange(nhuCau.dienTichMin, nhuCau.dienTichMax)}
      </td>
      <td
        className={`${styles.td} ${styles.numeric}`}
        title={formatKhoangGiaDayDu(nhuCau.giaMin, nhuCau.giaMax)}
      >
        {formatKhoangGia(nhuCau.giaMin, nhuCau.giaMax)}
      </td>
      <td className={styles.td}>
        <span
          className={hasGhiChu ? styles.note : `${styles.note} ${styles.muted}`}
          title={hasGhiChu ? ghiChu : undefined}
        >
          {ghiChu}
        </span>
      </td>
      <td className={styles.td}>
        <NhuCauStatusBadge trangThai={nhuCau.trangThai} />
      </td>
      {canManage && (
        <td className={styles.td}>
          <NhuCauActions nhuCau={nhuCau} onDuyet={onDuyet} onTuChoi={onTuChoi} />
        </td>
      )}
    </tr>
  );
}

export default function NhuCauNoiBoTable({
  items,
  canManage,
  isUpdating = false,
  onDuyet = undefined,
  onTuChoi = undefined,
}) {
  const columns = canManage ? [...COLUMNS, ACTION_COLUMN] : COLUMNS;
  const wrapperClass = isUpdating
    ? `${styles.tableWrapper} ${styles.updating}`
    : styles.tableWrapper;

  return (
    <div className={wrapperClass}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={column.numeric ? `${styles.th} ${styles.numeric}` : styles.th}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((nhuCau) => {
            const lyDo = typeof nhuCau.lyDoTuChoi === 'string' ? nhuCau.lyDoTuChoi.trim() : '';
            const hasLyDo = nhuCau.trangThai === TRANG_THAI_NHU_CAU.TU_CHOI && Boolean(lyDo);
            return (
              <Fragment key={nhuCau.id}>
                <NhuCauRow
                  nhuCau={nhuCau}
                  canManage={canManage}
                  hasLyDo={hasLyDo}
                  onDuyet={onDuyet}
                  onTuChoi={onTuChoi}
                />
                {hasLyDo && (
                  <tr className={styles.reasonRow}>
                    <td colSpan={columns.length} className={styles.reasonCell}>
                      <span className={styles.reasonLabel}>Lý do từ chối:</span> {lyDo}
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
