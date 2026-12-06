import { Link } from 'react-router-dom';
import { formatArea, formatCurrency } from '../../../utils/format';
import { formatViTri } from '../../nhu-cau/utils/nhuCauFormat';
import { formatLoaiBds } from '../constants/batDongSanKhachHangConstants';
import DiemPhuHop from '../../../components/DiemPhuHop';
import {
  GoiYBatDongSanEmpty,
  GoiYBatDongSanError,
  GoiYBatDongSanSkeleton,
} from './GoiYBatDongSanStates';
import { KhachHangTableCard, formatTableCountStatus } from './KhachHangTableFeedback';
import cellStyles from './NhuCauPhuHopBdsTable.module.css';
import styles from './GoiYBatDongSanTable.module.css';

const MIN_WIDTH = 960;
const UNIT_LABEL = 'BĐS gợi ý';

const COLUMNS = [
  { key: 'maBds', label: 'Mã BĐS' },
  { key: 'chuSoHuu', label: 'Chủ sở hữu' },
  { key: 'loaiBds', label: 'Loại BĐS' },
  { key: 'viTri', label: 'Vị trí' },
  { key: 'dienTich', label: 'Diện tích', alignRight: true },
  { key: 'gia', label: 'Giá', alignRight: true },
  { key: 'diem', label: 'Điểm phù hợp & Lý do' },
];

function OwnerCell({ batDongSan }) {
  const name = batDongSan.tenChuSoHuu || '—';
  return (
    <td>
      {batDongSan.khachHangId ? (
        <Link to={`/admin/khach-hang/${batDongSan.khachHangId}`} className={cellStyles.khLink}>
          {name}
        </Link>
      ) : (
        <span className={cellStyles.khLink}>{name}</span>
      )}
      {batDongSan.maKh && <span className={cellStyles.khCode}>{batDongSan.maKh}</span>}
    </td>
  );
}

export default function GoiYBatDongSanTable({
  items,
  isLoading,
  isFetching,
  isError,
  errorStatus,
  errorMessage,
  onRetry,
  onBack,
}) {
  const hasData = items.length > 0;
  const showRows = !isLoading && hasData;
  const showInlineError = !isLoading && isError && hasData;

  let emptyOrErrorState = null;
  if (!isLoading && isError && !hasData) {
    emptyOrErrorState = (
      <GoiYBatDongSanError
        errorStatus={errorStatus}
        errorMessage={errorMessage}
        onRetry={onRetry}
        onBack={onBack}
      />
    );
  } else if (!isLoading && !hasData) {
    emptyOrErrorState = <GoiYBatDongSanEmpty onBack={onBack} />;
  }

  const rows = items.map(({ batDongSan, diemPhuHop, lyDo }) => (
    <tr key={batDongSan.id}>
      <td>
        <Link to={`/bat-dong-san/${batDongSan.id}`} className={styles.codeLink}>
          {batDongSan.maBds}
        </Link>
      </td>
      <OwnerCell batDongSan={batDongSan} />
      <td className={cellStyles.nowrapCell}>{formatLoaiBds(batDongSan.loaiBds)}</td>
      <td className={cellStyles.nowrapCell}>{formatViTri(batDongSan.viTri)}</td>
      <td className={`${cellStyles.alignRight} ${cellStyles.numericCell}`}>
        {formatArea(batDongSan.dienTich) || '—'}
      </td>
      <td className={`${cellStyles.alignRight} ${cellStyles.priceCell}`}>
        {formatCurrency(batDongSan.gia) || '—'}
      </td>
      <td className={cellStyles.scoreCell}>
        <DiemPhuHop diemPhuHop={diemPhuHop} lyDo={lyDo} />
      </td>
    </tr>
  ));

  return (
    <KhachHangTableCard
      ariaLabel="Danh sách bất động sản gợi ý"
      title="Bất động sản phù hợp"
      statusText={formatTableCountStatus({
        totalElements: items.length,
        unitLabel: UNIT_LABEL,
        isTableLoading: isLoading,
        isError,
        hasData,
      })}
      showInlineError={showInlineError}
      inlineErrorMessage={errorMessage}
      onRetry={onRetry}
      columns={COLUMNS}
      minWidth={MIN_WIDTH}
      alignTop
      isTableLoading={isLoading}
      isFetching={isFetching}
      showRows={showRows}
      rows={rows}
      skeleton={<GoiYBatDongSanSkeleton minWidth={MIN_WIDTH} />}
      emptyOrErrorState={emptyOrErrorState}
    />
  );
}
