import { useId, useState } from 'react';
import Icon from '../../../components/Icon';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import ChucVuFormModal from '../components/ChucVuFormModal';
import { ChucVuEmpty, ChucVuError, ChucVuLoading } from '../components/ChucVuListStates';
import ChucVuTable from '../components/ChucVuTable';
import XoaChucVuModal from '../components/XoaChucVuModal';
import { MSG_XOA_THAT_BAI } from '../constants/chucVuOptions';
import { useSuaChucVu, useThemChucVu, useXoaChucVu } from '../hooks/useChucVuMutations';
import useDanhSachChucVu from '../hooks/useDanhSachChucVu';
import styles from './ChucVuPage.module.css';

export default function ChucVuPage() {
  const titleId = useId();
  const { showToast } = useAuth();
  const danhSach = useDanhSachChucVu();
  const themMutation = useThemChucVu();
  const suaMutation = useSuaChucVu();
  const xoaMutation = useXoaChucVu();
  const [formTarget, setFormTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');

  const isEdit = Boolean(formTarget?.item);
  const openCreate = () => setFormTarget({ item: null });
  const closeForm = () => setFormTarget(null);

  const handleSaved = (response) => {
    const fallback = isEdit ? 'Sửa chức vụ thành công' : 'Thêm chức vụ thành công';
    closeForm();
    showToast(response?.message || fallback, 'success');
  };

  const openDelete = (item) => {
    setDeleteError('');
    setDeleteTarget(item);
  };

  const closeDelete = () => {
    setDeleteTarget(null);
    setDeleteError('');
  };

  const handleConfirmDelete = () => {
    xoaMutation.mutate(deleteTarget.id, {
      onSuccess: (response) => {
        closeDelete();
        showToast(response?.message || 'Xóa chức vụ thành công', 'success');
      },
      onError: (error) => setDeleteError(getErrorMessage(error, MSG_XOA_THAT_BAI)),
    });
  };

  const renderContent = () => {
    if (danhSach.isError) return <ChucVuError onRetry={() => danhSach.refetch()} />;
    if (danhSach.isPending) return <ChucVuLoading />;
    if (danhSach.items.length === 0) return <ChucVuEmpty onAdd={openCreate} />;
    return (
      <ChucVuTable
        items={danhSach.items}
        isUpdating={danhSach.isFetching}
        onEdit={(item) => setFormTarget({ item })}
        onDelete={openDelete}
      />
    );
  };

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 id={titleId} className={styles.title}>
            Chức vụ
          </h1>
          <p className={styles.description}>Quản lý danh mục chức vụ của nhân viên.</p>
        </div>
        <button type="button" className={styles.primaryButton} onClick={openCreate}>
          <Icon name="plus" />
          Thêm chức vụ
        </button>
      </header>

      {renderContent()}

      {formTarget && (
        <ChucVuFormModal
          key={isEdit ? formTarget.item.id : 'create'}
          chucVu={formTarget.item}
          mutation={isEdit ? suaMutation : themMutation}
          onSuccess={handleSaved}
          onClose={closeForm}
        />
      )}

      <XoaChucVuModal
        chucVu={deleteTarget}
        isLoading={xoaMutation.isPending}
        errorMessage={deleteError}
        onClose={closeDelete}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
