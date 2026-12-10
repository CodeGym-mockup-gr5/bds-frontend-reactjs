import Pagination from '../../../components/Pagination';
import { EmptyState, ErrorBanner } from '../../bat-dong-san/components/ListState';
import { DU_AN_PAGE_SIZE, DU_AN_SKELETON_COUNT } from '../constants/duAnOptions';
import DuAnCard from './DuAnCard';
import DuAnCardSkeleton from './DuAnCardSkeleton';
import styles from './DuAnResults.module.css';

const SKELETON_KEYS = Array.from(
  { length: DU_AN_SKELETON_COUNT },
  (_, index) => `du-an-skeleton-${index}`,
);
const NETWORK_ERROR_MESSAGE = 'Đã có lỗi kết nối hoặc máy chủ. Bộ lọc của bạn vẫn được giữ nguyên.';
const EMPTY_TITLE = 'Chưa có dự án phù hợp';
const EMPTY_DESCRIPTION = 'Hãy thay đổi loại hình, tình trạng hoặc từ khóa để xem thêm dự án khác.';

function getTitle({ total, isLoading, hasNoData, hasActiveFilters }) {
  if (isLoading) return 'Đang tải dự án...';
  if (hasNoData) return 'Chưa tải được danh sách dự án';
  if (hasActiveFilters) return `Tìm thấy ${total} dự án`;
  return `Danh sách dự án (${total})`;
}

function ResultsBody({ list, hasActiveFilters, onReset, onLastPage }) {
  if (list.isLoading) {
    return (
      <div className={styles.grid} aria-busy="true">
        {SKELETON_KEYS.map((key) => (
          <DuAnCardSkeleton key={key} />
        ))}
      </div>
    );
  }

  const errorBanner = list.isError && (
    <ErrorBanner
      title="Không tải được danh sách dự án"
      message={list.errorMessage || NETWORK_ERROR_MESSAGE}
      actionLabel="Thử lại"
      onAction={() => list.refetch()}
    />
  );

  if (!list.items.length && list.totalElements > 0 && !list.isError) {
    return (
      <EmptyState
        title="Trang này không có kết quả"
        description={`Danh sách hiện chỉ có ${list.totalPages} trang.`}
        actionLabel="Về trang cuối"
        onAction={onLastPage}
      />
    );
  }

  if (!list.items.length) {
    return (
      errorBanner || (
        <EmptyState
          title={EMPTY_TITLE}
          description={hasActiveFilters ? EMPTY_DESCRIPTION : ''}
          actionLabel={hasActiveFilters ? 'Xóa bộ lọc' : ''}
          onAction={onReset}
        />
      )
    );
  }

  return (
    <>
      {errorBanner}
      <div
        className={`${styles.grid} ${list.isPlaceholderData ? styles.stale : ''}`}
        aria-busy={list.isFetching}
      >
        {list.items.map((item) => (
          <DuAnCard key={item.id} duAn={item} />
        ))}
      </div>
    </>
  );
}

export default function DuAnResults({ list, page, hasActiveFilters, onPageChange, onReset }) {
  const total = list.totalElements;
  const count = list.items.length;
  const from = (page - 1) * DU_AN_PAGE_SIZE + 1;
  const to = from + count - 1;
  const hasNoData = list.isError && !list.items.length;

  return (
    <section className={styles.results} aria-labelledby="ket-qua-du-an">
      <div className={styles.header}>
        <h2 id="ket-qua-du-an" className={styles.title} aria-live="polite">
          {getTitle({ total, isLoading: list.isLoading, hasNoData, hasActiveFilters })}
        </h2>
      </div>

      <ResultsBody
        list={list}
        hasActiveFilters={hasActiveFilters}
        onReset={onReset}
        onLastPage={() => onPageChange(list.totalPages)}
      />

      {!list.isLoading && total > 0 && (
        <div className={styles.footer}>
          {count > 0 && (
            <p className={styles.range}>
              Hiển thị {from}–{to} trên {total} dự án
            </p>
          )}
          <Pagination
            page={page}
            totalPages={list.totalPages}
            onChange={onPageChange}
            disabled={list.isFetching}
          />
        </div>
      )}
    </section>
  );
}
