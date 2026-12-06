import Pagination from '../../../components/Pagination';
import { formatNumber } from '../../../utils/format';
import scrollToTop from '../../../utils/scrollUtils';
import { BieuMauEmpty, BieuMauError, BieuMauLoading } from './BieuMauListStates';
import BieuMauTable from './BieuMauTable';
import styles from './BieuMauTable.module.css';

export default function BieuMauResults({ danhSach, canManage, onAdd, onEdit, onDelete }) {
  if (danhSach.isError) return <BieuMauError onRetry={() => danhSach.refetch()} />;
  if (danhSach.isPending) return <BieuMauLoading />;
  if (danhSach.totalElements === 0) return <BieuMauEmpty onAdd={canManage ? onAdd : undefined} />;

  const handlePageChange = (nextPage) => {
    danhSach.setPage(nextPage - 1);
    scrollToTop();
  };

  return (
    <BieuMauTable
      items={danhSach.items}
      isUpdating={danhSach.isUpdating}
      canManage={canManage}
      onEdit={onEdit}
      onDelete={onDelete}
      footer={
        <div className={styles.footer}>
          <p className={styles.summary} role="status">
            {`Tổng số: ${formatNumber(danhSach.totalElements)} biểu mẫu`}
          </p>
          {danhSach.totalPages > 1 && (
            <Pagination
              page={danhSach.page + 1}
              totalPages={danhSach.totalPages}
              onChange={handlePageChange}
              disabled={danhSach.isUpdating}
            />
          )}
        </div>
      }
    />
  );
}
