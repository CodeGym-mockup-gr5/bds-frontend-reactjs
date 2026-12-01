import { useState } from 'react';
import Icon from '../../../components/Icon';
import useAuth from '../../../hooks/useAuth';
import useChonThongBao from '../hooks/useChonThongBao';
import { useSuaThongBao, useThemThongBao } from '../hooks/useThongBaoMutations';
import useXoaThongBao from '../hooks/useXoaThongBao';
import { EMPTY_THONG_BAO_FORM, toFormValues } from '../utils/thongBaoValidation';
import ThongBaoFormModal from './ThongBaoFormModal';
import ThongBaoResults from './ThongBaoResults';
import XoaThongBaoModal from './XoaThongBaoModal';
import styles from './ThongBaoAdminPanel.module.css';

export default function ThongBaoAdminPanel({ danhSach, onPageChange }) {
  const chon = useChonThongBao(danhSach.items);
  const { showToast } = useAuth();
  const xoaMutation = useXoaThongBao();
  const themMutation = useThemThongBao();
  const suaMutation = useSuaThongBao();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formState, setFormState] = useState(null);

  const closeForm = () => setFormState(null);
  const openCreate = () => setFormState({ mode: 'create' });

  const handleCreated = (response) => {
    closeForm();
    chon.clearSelection();
    danhSach.setPage(0);
    showToast(response?.message || 'Thêm thông báo thành công', 'success');
  };

  const handleUpdated = (response) => {
    closeForm();
    showToast(response?.message || 'Sửa thông báo thành công', 'success');
  };

  const isEdit = formState?.mode === 'edit';

  const handleDeleteSelected = () => {
    const selected = danhSach.items.filter((item) => chon.selectedIds.includes(item.id));
    if (selected.length === 0) {
      showToast('Chưa chọn dữ liệu để xóa', 'error');
      return;
    }
    setDeleteTarget({ items: selected });
  };

  const handleConfirmDelete = () => {
    const ids = deleteTarget.items.map((item) => item.id);
    xoaMutation.mutate(ids, {
      onSuccess: (result) => {
        setDeleteTarget(null);
        chon.clearSelection();
        if (result.failedCount === 0) {
          showToast('Xóa thành công', 'success');
        } else {
          showToast(result.errorMessage, 'error');
        }
      },
    });
  };

  return (
    <>
      <div className={styles.toolbar}>
        <button type="button" className={styles.primaryButton} onClick={openCreate}>
          <Icon name="plus" />
          Thêm mới thông báo
        </button>
        <button type="button" className={styles.dangerButton} onClick={handleDeleteSelected}>
          <Icon name="trash" />
          Xóa nhiều
        </button>
      </div>

      <ThongBaoResults
        danhSach={danhSach}
        chon={chon}
        canManage
        onAdd={openCreate}
        onEdit={(item) => setFormState({ mode: 'edit', item })}
        onDelete={(items) => setDeleteTarget({ items })}
        onPageChange={onPageChange}
      />

      {formState && (
        <ThongBaoFormModal
          key={isEdit ? formState.item.id : 'create'}
          isOpen
          title={isEdit ? 'Chỉnh sửa thông báo' : 'Thêm mới thông báo'}
          initialValues={isEdit ? toFormValues(formState.item) : EMPTY_THONG_BAO_FORM}
          mutation={isEdit ? suaMutation : themMutation}
          buildMutationInput={
            isEdit ? (payload) => ({ id: formState.item.id, payload }) : undefined
          }
          onSuccess={isEdit ? handleUpdated : handleCreated}
          onError={(message) => showToast(message, 'error')}
          onClose={closeForm}
        />
      )}

      <XoaThongBaoModal
        target={deleteTarget}
        isLoading={xoaMutation.isPending}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
