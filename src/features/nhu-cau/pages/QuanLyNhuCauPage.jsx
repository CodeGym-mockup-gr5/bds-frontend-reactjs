import { useId } from 'react';
import scrollToTop from '../../../utils/scrollUtils';
import DuyetNhuCauModal from '../components/DuyetNhuCauModal';
import NhuCauFilterCard from '../components/NhuCauFilterCard';
import {
  NhuCauEmpty,
  NhuCauError,
  NhuCauLoading,
  NhuCauNoResult,
} from '../components/NhuCauListStates';
import NhuCauNoiBoTable from '../components/NhuCauNoiBoTable';
import NhuCauPagination from '../components/NhuCauPagination';
import NhuCauTrangThaiChips from '../components/NhuCauTrangThaiChips';
import TuChoiNhuCauModal from '../components/TuChoiNhuCauModal';
import useDuyetNhuCau from '../hooks/useDuyetNhuCau';
import useNhuCauNoiBo from '../hooks/useNhuCauNoiBo';
import useTuChoiNhuCau from '../hooks/useTuChoiNhuCau';
import styles from './QuanLyNhuCauPage.module.css';

function NhuCauNoiBoResults({ danhSach, duyet, tuChoi, onChangePage }) {
  if (danhSach.isError) return <NhuCauError onRetry={() => danhSach.refetch()} />;
  if (danhSach.isPending || danhSach.isRecoveringPage) return <NhuCauLoading />;
  if (danhSach.totalElements === 0) {
    if (danhSach.isFiltered) return <NhuCauNoResult onClearFilter={danhSach.resetFilter} />;
    if (danhSach.trangThai) return <NhuCauNoResult />;
    return <NhuCauEmpty title="Chưa có nhu cầu nào" />;
  }

  const isUpdating = danhSach.isFetching && danhSach.isPlaceholderData;

  return (
    <div className={styles.card}>
      <NhuCauNoiBoTable
        items={danhSach.items}
        canManage={danhSach.isAdmin}
        isUpdating={isUpdating}
        onDuyet={duyet.open}
        onTuChoi={tuChoi.open}
      />
      <NhuCauPagination
        page={danhSach.page}
        totalPages={danhSach.totalPages}
        disabled={isUpdating}
        onChange={onChangePage}
      />
    </div>
  );
}

export default function QuanLyNhuCauPage() {
  const titleId = useId();
  const danhSach = useNhuCauNoiBo();
  const duyet = useDuyetNhuCau();
  const tuChoi = useTuChoiNhuCau();
  const showCount = !danhSach.isPending && !danhSach.isError;

  const handleChangePage = (nextPage) => {
    danhSach.setPage(nextPage);
    scrollToTop();
  };

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <h1 id={titleId} className={styles.title}>
        Danh sách nhu cầu
      </h1>

      {danhSach.isAdmin && (
        <NhuCauTrangThaiChips
          value={danhSach.trangThai}
          counts={danhSach.thongKe}
          onSelect={danhSach.selectTrangThai}
        />
      )}

      <NhuCauFilterCard
        filter={danhSach.draftFilter}
        dienTichError={danhSach.dienTichError}
        showKeyword
        onChange={danhSach.changeDraft}
        onSubmit={danhSach.applyFilter}
        onReset={danhSach.resetFilter}
      />

      <div className={styles.results} aria-busy={danhSach.isFetching}>
        {showCount && (
          <p className={styles.count} role="status">
            {`Tìm thấy ${danhSach.totalElements} nhu cầu`}
          </p>
        )}
        <NhuCauNoiBoResults
          danhSach={danhSach}
          duyet={duyet}
          tuChoi={tuChoi}
          onChangePage={handleChangePage}
        />
      </div>

      <DuyetNhuCauModal
        nhuCau={duyet.target}
        isPending={duyet.isPending}
        onClose={duyet.close}
        onConfirm={duyet.confirm}
      />
      <TuChoiNhuCauModal form={tuChoi} />
    </section>
  );
}
