import { Link, useNavigate, useParams } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { ArrowLeftIcon } from '../components/KhachHangIcons';
import { KhachHangError, KhachHangLoading } from '../components/KhachHangListStates';
import SuaKhachHangForm from '../components/SuaKhachHangForm';
import useChiTietKhachHang from '../hooks/useChiTietKhachHang';
import styles from './SuaKhachHangPage.module.css';

export default function SuaKhachHangPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useAuth();
  const { khachHang, isPending, isError, refetch } = useChiTietKhachHang(id);

  const handleSuccess = (responseData) => {
    showToast(responseData?.message || 'Cập nhật thông tin khách hàng thành công', 'success');
    navigate(`/admin/khach-hang/${id}`, { replace: true });
  };

  const renderContent = () => {
    if (isPending) {
      return (
        <div className={styles.card}>
          <KhachHangLoading />
        </div>
      );
    }

    if (isError || !khachHang) {
      return (
        <div className={styles.card}>
          <KhachHangError onRetry={() => refetch()} />
        </div>
      );
    }

    return <SuaKhachHangForm key={khachHang.id} khachHang={khachHang} onSuccess={handleSuccess} />;
  };

  return (
    <div className={styles.page}>
      <Link to={`/admin/khach-hang/${id}`} className={styles.backLink}>
        <ArrowLeftIcon size={16} />
        <span>Quay lại</span>
      </Link>

      <header className={styles.header}>
        <h1 className={styles.title}>Chỉnh sửa thông tin khách hàng</h1>
      </header>

      {renderContent()}
    </div>
  );
}
