import { useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { EmptyState, ErrorBanner } from '../../bat-dong-san/components/ListState';
import pageStyles from '../../bieu-mau/pages/BieuMauPage.module.css';
import stateStyles from '../../bieu-mau/components/BieuMauListStates.module.css';
import DuAnForm from '../components/DuAnForm';
import useDuAnDetail from '../hooks/useDuAnDetail';
import { useLuuDuAn } from '../hooks/useDuAnMutations';
import { toFormValues } from '../utils/duAnValidation';

const LIST_PATH = '/admin/du-an';

export default function DuAnFormPage() {
  const { id } = useParams();
  const isEdit = id !== undefined;
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useAuth();
  const detail = useDuAnDetail(id);
  const mutation = useLuuDuAn(id);
  const initialValues = useMemo(
    () => toFormValues(isEdit ? detail.duAn : null),
    [isEdit, detail.duAn],
  );

  const goBack = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate(LIST_PATH, { replace: true });
  };

  const handleSuccess = (response) => {
    showToast(
      response?.message || (isEdit ? 'Cập nhật dự án thành công' : 'Thêm dự án thành công'),
      'success',
    );
    navigate(LIST_PATH);
  };

  const renderContent = () => {
    if (!isEdit) {
      return null;
    }
    if (detail.isNotFound) {
      return (
        <EmptyState title="Không tìm thấy dự án" actionLabel="Về danh sách" onAction={goBack} />
      );
    }
    if (detail.isError) {
      return (
        <ErrorBanner
          title="Không tải được dự án"
          message="Đã có lỗi khi tải dữ liệu. Vui lòng thử lại."
          actionLabel="Thử lại"
          onAction={() => detail.refetch()}
        />
      );
    }
    if (detail.isLoading || !detail.duAn) {
      return (
        <div className={stateStyles.card} role="status" aria-busy="true">
          <p className={stateStyles.text}>Đang tải dữ liệu dự án...</p>
        </div>
      );
    }
    return null;
  };

  const state = renderContent();

  return (
    <section className={pageStyles.page}>
      <header className={pageStyles.header}>
        <h1 className={pageStyles.title}>{isEdit ? 'Chỉnh sửa dự án' : 'Thêm dự án'}</h1>
      </header>
      {state || (
        <DuAnForm
          key={detail.duAn?.id || 'them-moi'}
          initialValues={initialValues}
          mutation={mutation}
          onSuccess={handleSuccess}
          onError={(message) => showToast(message, 'error')}
          onCancel={goBack}
        />
      )}
    </section>
  );
}
