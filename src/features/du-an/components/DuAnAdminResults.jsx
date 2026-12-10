import Pagination from '../../../components/Pagination';
import { formatNumber } from '../../../utils/format';
import { EmptyState, ErrorBanner } from '../../bat-dong-san/components/ListState';
import tableStyles from '../../bieu-mau/components/BieuMauTable.module.css';
import stateStyles from '../../bieu-mau/components/BieuMauListStates.module.css';
import DuAnAdminTable from './DuAnAdminTable';

const SKELETON_KEYS = Array.from({ length: 6 }, (_, index) => `du-an-admin-skeleton-${index}`);

function DuAnAdminLoading() {
  return (
    <div className={stateStyles.card} role="status" aria-busy="true">
      <p className={stateStyles.srOnly}>Đang tải danh sách dự án...</p>
      <ul className={stateStyles.skeletonList} aria-hidden="true">
        {SKELETON_KEYS.map((key) => (
          <li key={key} className={stateStyles.skeletonRow}>
            <span className={`${stateStyles.skeleton} ${stateStyles.skeletonCode}`} />
            <span className={`${stateStyles.skeleton} ${stateStyles.skeletonName}`} />
            <span className={`${stateStyles.skeleton} ${stateStyles.skeletonContent}`} />
            <span className={`${stateStyles.skeleton} ${stateStyles.skeletonActions}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DuAnAdminResults({
  list,
  noiBatIds,
  page,
  hasActiveFilters,
  onPageChange,
  onReset,
  onEdit,
  onDelete,
}) {
  if (list.isLoading) return <DuAnAdminLoading />;

  if (list.isError && !list.items.length) {
    return (
      <ErrorBanner
        title="Không tải được danh sách dự án"
        message={list.errorMessage || 'Đã có lỗi khi tải dữ liệu. Vui lòng thử lại.'}
        actionLabel="Thử lại"
        onAction={() => list.refetch()}
      />
    );
  }

  if (!list.items.length && list.totalElements > 0) {
    return (
      <EmptyState
        title="Trang này không có kết quả"
        actionLabel="Về trang cuối"
        onAction={() => onPageChange(list.totalPages)}
      />
    );
  }

  if (!list.items.length) {
    return (
      <EmptyState
        title={hasActiveFilters ? 'Không tìm thấy dự án phù hợp' : 'Chưa có dự án nào'}
        actionLabel={hasActiveFilters ? 'Xóa bộ lọc' : ''}
        onAction={onReset}
      />
    );
  }

  return (
    <DuAnAdminTable
      items={list.items}
      noiBatIds={noiBatIds}
      isUpdating={list.isFetching && list.isPlaceholderData}
      onEdit={onEdit}
      onDelete={onDelete}
      footer={
        <div className={tableStyles.footer}>
          <p className={tableStyles.summary} role="status">
            {`Tổng số: ${formatNumber(list.totalElements)} dự án`}
          </p>
          {list.totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={list.totalPages}
              onChange={onPageChange}
              disabled={list.isFetching && list.isPlaceholderData}
            />
          )}
        </div>
      }
    />
  );
}
