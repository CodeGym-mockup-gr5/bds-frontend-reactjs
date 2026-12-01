import ThongBaoPagination from './ThongBaoPagination';
import { ThongBaoEmpty, ThongBaoError, ThongBaoLoading } from './ThongBaoListStates';
import ThongBaoTable from './ThongBaoTable';

export default function ThongBaoResults({
  danhSach,
  chon = null,
  onAdd = undefined,
  onEdit = undefined,
  onDelete = undefined,
  onPageChange,
}) {
  const canManage = Boolean(chon);

  if (danhSach.isError) return <ThongBaoError onRetry={() => danhSach.refetch()} />;
  if (danhSach.isPending) return <ThongBaoLoading showControls={canManage} />;
  if (danhSach.totalElements === 0) return <ThongBaoEmpty onAdd={onAdd} />;

  const isUpdating = danhSach.isFetching && danhSach.isPlaceholderData;

  const handleChangePage = (nextPage) => {
    chon?.clearSelection();
    danhSach.setPage(nextPage);
    onPageChange();
  };

  return (
    <ThongBaoTable
      items={danhSach.items}
      selectedIds={chon?.selectedIds}
      isUpdating={isUpdating}
      onToggleOne={chon?.toggleOne}
      onToggleAll={chon?.toggleAll}
      onEdit={onEdit}
      onDelete={onDelete ? (item) => onDelete([item]) : undefined}
      footer={
        <ThongBaoPagination
          page={danhSach.page}
          size={danhSach.size}
          itemCount={danhSach.items.length}
          totalElements={danhSach.totalElements}
          totalPages={danhSach.totalPages}
          rangePage={danhSach.displayedPage}
          disabled={isUpdating}
          onChange={handleChangePage}
        />
      }
    />
  );
}
