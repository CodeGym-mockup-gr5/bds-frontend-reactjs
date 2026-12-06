import { useId, useState } from 'react';
import Icon from '../../../components/Icon';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import { ROLES } from '../../../utils/auth';
import BieuMauFormModal from '../components/BieuMauFormModal';
import BieuMauResults from '../components/BieuMauResults';
import XoaBieuMauModal from '../components/XoaBieuMauModal';
import { MSG_XOA_THAT_BAI } from '../constants/bieuMauOptions';
import { useSuaBieuMau, useThemBieuMau, useXoaBieuMau } from '../hooks/useBieuMauMutations';
import useDanhSachBieuMau from '../hooks/useDanhSachBieuMau';
import styles from './BieuMauPage.module.css';

export default function BieuMauPage() {
  const titleId = useId();
  const { hasRole, showToast } = useAuth();
  const isAdmin = hasRole([ROLES.ADMIN]);
  const danhSach = useDanhSachBieuMau();
  const themMutation = useThemBieuMau();
  const suaMutation = useSuaBieuMau();
  const xoaMutation = useXoaBieuMau();
  const [formTarget, setFormTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');

  const isEdit = Boolean(formTarget?.item);
  const openCreate = () => setFormTarget({ item: null });
  const closeForm = () => setFormTarget(null);

  const handleSaved = (response) => {
    const fallback = isEdit ? 'Sửa hồ sơ biểu mẫu thành công' : 'Thêm hồ sơ biểu mẫu thành công';
    if (!isEdit) danhSach.setPage(0);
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
      onSuccess: () => {
        closeDelete();
        showToast('Xóa thành công', 'success');
      },
      onError: (error) => setDeleteError(getErrorMessage(error, MSG_XOA_THAT_BAI)),
    });
  };

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 id={titleId} className={styles.title}>
            Biểu mẫu
          </h1>
          <p className={styles.description}>
            {isAdmin
              ? 'Quản lý hồ sơ biểu mẫu dùng chung của trung tâm.'
              : 'Xem và tải hồ sơ biểu mẫu dùng chung của trung tâm.'}
          </p>
        </div>
        {isAdmin && (
          <button type="button" className={styles.primaryButton} onClick={openCreate}>
            <Icon name="plus" />
            Thêm biểu mẫu
          </button>
        )}
      </header>

      <BieuMauResults
        danhSach={danhSach}
        canManage={isAdmin}
        onAdd={openCreate}
        onEdit={(item) => setFormTarget({ item })}
        onDelete={openDelete}
      />

      {isAdmin && formTarget && (
        <BieuMauFormModal
          key={isEdit ? formTarget.item.id : 'create'}
          bieuMau={formTarget.item}
          mutation={isEdit ? suaMutation : themMutation}
          onSuccess={handleSaved}
          onClose={closeForm}
        />
      )}

      {isAdmin && (
        <XoaBieuMauModal
          bieuMau={deleteTarget}
          isLoading={xoaMutation.isPending}
          errorMessage={deleteError}
          onClose={closeDelete}
          onConfirm={handleConfirmDelete}
        />
      )}
    </section>
  );
}
