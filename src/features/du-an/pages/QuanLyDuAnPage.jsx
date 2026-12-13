import { useId, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/Icon';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import scrollToTop from '../../../utils/scrollUtils';
import styles from '../../bieu-mau/pages/BieuMauPage.module.css';
import DuAnAdminResults from '../components/DuAnAdminResults';
import DuAnFilterBar from '../components/DuAnFilterBar';
import XoaDuAnModal from '../components/XoaDuAnModal';
import useDuAnFilters from '../hooks/useDuAnFilters';
import useDuAnList from '../hooks/useDuAnList';
import { useXoaDuAn } from '../hooks/useDuAnMutations';
import useDuAnNoiBat from '../hooks/useDuAnNoiBat';

export default function QuanLyDuAnPage() {
  const titleId = useId();
  const navigate = useNavigate();
  const { showToast } = useAuth();
  const filterState = useDuAnFilters();
  const list = useDuAnList(filterState.apiParams);
  const noiBat = useDuAnNoiBat();
  const xoaMutation = useXoaDuAn();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const noiBatIds = useMemo(() => new Set(noiBat.items.map((item) => item.id)), [noiBat.items]);

  const handlePageChange = (nextPage) => {
    filterState.goToPage(nextPage);
    scrollToTop();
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
        showToast(response?.message || 'Xóa dự án thành công', 'success');
      },
      onError: (error) =>
        setDeleteError(getErrorMessage(error, 'Không thể xóa dự án lúc này. Vui lòng thử lại.')),
    });
  };

  return (
    <section className={styles.page} aria-labelledby={titleId}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 id={titleId} className={styles.title}>
            Dự án
          </h1>
          <p className={styles.description}>Quản lý các dự án bất động sản hiển thị trên REALIA.</p>
        </div>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => navigate('/admin/du-an/them-moi')}
        >
          <Icon name="plus" />
          Thêm dự án
        </button>
      </header>

      <DuAnFilterBar
        filters={filterState.filters}
        hasActiveFilters={filterState.hasActiveFilters}
        onSelectLoaiHinh={filterState.selectLoaiHinh}
        onSelectTinhTrang={filterState.selectTinhTrang}
        onSelectViTri={filterState.selectViTri}
        onSearch={filterState.applySearch}
        onReset={filterState.resetFilters}
      />

      <DuAnAdminResults
        list={list}
        noiBatIds={noiBatIds}
        page={filterState.page}
        hasActiveFilters={filterState.hasActiveFilters}
        onPageChange={handlePageChange}
        onReset={filterState.resetFilters}
        onEdit={(item) => navigate(`/admin/du-an/${item.id}/sua`)}
        onDelete={openDelete}
      />

      <XoaDuAnModal
        duAn={deleteTarget}
        isLoading={xoaMutation.isPending}
        errorMessage={deleteError}
        onClose={closeDelete}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
