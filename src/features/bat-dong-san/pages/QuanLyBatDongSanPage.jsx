import { useId, useState } from 'react';
import Pagination from '../../../components/Pagination';
import scrollToTop from '../../../utils/scrollUtils';
import BatDongSanDetailModal from '../components/BatDongSanDetailModal';
import QuanLyBdsFilterCard from '../components/QuanLyBdsFilterCard';
import {
  QuanLyBdsEmpty,
  QuanLyBdsError,
  QuanLyBdsLoading,
  QuanLyBdsNoResult,
} from '../components/QuanLyBdsListStates';
import QuanLyBdsTable from '../components/QuanLyBdsTable';
import tableStyles from '../components/QuanLyBdsTable.module.css';
import XoaBatDongSanModal from '../components/XoaBatDongSanModal';
import useQuanLyBatDongSanList from '../hooks/useQuanLyBatDongSanList';
import useXoaBatDongSan from '../hooks/useXoaBatDongSan';
import styles from './QuanLyBatDongSanPage.module.css';

function getRangeText(page, pageSize, itemCount, totalElements) {
  if (totalElements === 0 || itemCount === 0) {
    return '';
  }
  const from = page * pageSize + 1;
  const to = page * pageSize + itemCount;
  return `Hiển thị ${from}–${to} trong ${totalElements} bất động sản`;
}

function QuanLyBdsResults({ danhSach, onViewDetail, onDelete, onPageChange }) {
  if (danhSach.isError) {
    return <QuanLyBdsError message={danhSach.errorMessage} onRetry={() => danhSach.refetch()} />;
  }
  if (danhSach.isPending) {
    return <QuanLyBdsLoading canDelete={danhSach.isAdmin} />;
  }
  if (danhSach.totalElements === 0) {
    if (danhSach.isFiltered) {
      return <QuanLyBdsNoResult onReset={danhSach.resetFilter} />;
    }
    return <QuanLyBdsEmpty />;
  }

  const isUpdating = danhSach.isFetching && danhSach.isPlaceholderData;
  const rangeText = getRangeText(
    danhSach.displayedPage,
    danhSach.pageSize,
    danhSach.items.length,
    danhSach.totalElements,
  );

  return (
    <QuanLyBdsTable
      items={danhSach.items}
      canDelete={danhSach.isAdmin}
      isUpdating={isUpdating}
      onViewDetail={onViewDetail}
      onDelete={danhSach.isAdmin ? onDelete : undefined}
      footer={
        <div className={tableStyles.footer}>
          <p className={tableStyles.summary} role="status">
            {rangeText}
          </p>
          <Pagination
            page={danhSach.page + 1}
            totalPages={danhSach.totalPages}
            disabled={isUpdating}
            onChange={onPageChange}
          />
        </div>
      }
    />
  );
}

export default function QuanLyBatDongSanPage() {
  const titleId = useId();
  const [selectedDetailId, setSelectedDetailId] = useState(null);
  const danhSach = useQuanLyBatDongSanList();
  const xoaBds = useXoaBatDongSan();

  const handleApplyFilter = (event) => {
    const applied = danhSach.applyFilter(event);
    if (applied) {
      scrollToTop();
    }
  };

  const handleResetFilter = () => {
    danhSach.resetFilter();
    scrollToTop();
  };

  const handlePageChange = (nextPageOneBased) => {
    danhSach.setPage(nextPageOneBased - 1);
    scrollToTop();
  };

  const handleViewDetail = (item) => {
    setSelectedDetailId(item.id);
  };

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <header className={styles.header}>
        <h1 id={titleId} className={styles.title}>
          Danh sách bất động sản
        </h1>
        <p className={styles.subtitle}>Tra cứu, lọc và theo dõi danh sách BĐS của trung tâm.</p>
      </header>

      <QuanLyBdsFilterCard
        filter={danhSach.draftFilter}
        errors={danhSach.filterErrors}
        isSearching={danhSach.isFetching && danhSach.isPlaceholderData}
        onChangeText={danhSach.changeTextFilter}
        onBlurText={danhSach.blurTextFilter}
        onToggleTinhTrang={danhSach.toggleTinhTrang}
        onSubmit={handleApplyFilter}
        onReset={handleResetFilter}
      />

      <QuanLyBdsResults
        danhSach={danhSach}
        onViewDetail={handleViewDetail}
        onDelete={xoaBds.openDeleteModal}
        onPageChange={handlePageChange}
      />

      <BatDongSanDetailModal
        selectedId={selectedDetailId}
        onClose={() => setSelectedDetailId(null)}
      />

      {danhSach.isAdmin && (
        <XoaBatDongSanModal
          item={xoaBds.selectedBds}
          isDeleting={xoaBds.isDeleting}
          onClose={xoaBds.closeDeleteModal}
          onConfirm={xoaBds.confirmDelete}
        />
      )}
    </section>
  );
}
