import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { ArrowLeftIcon } from '../components/KhachHangIcons';
import ThemKhachHangForm from '../components/ThemKhachHangForm';
import styles from './SuaKhachHangPage.module.css';

export default function ThemKhachHangPage() {
  const navigate = useNavigate();
  const { showToast } = useAuth();

  const handleSuccess = (responseData) => {
    showToast(responseData?.message || 'Thêm khách hàng thành công', 'success');
    const createdId = responseData?.data?.id;
    navigate(createdId ? `/admin/khach-hang/${createdId}` : '/admin/khach-hang', {
      replace: true,
    });
  };

  return (
    <div className={styles.page}>
      <Link to="/admin/khach-hang" className={styles.backLink}>
        <ArrowLeftIcon size={16} />
        <span>Quay lại danh sách Khách hàng</span>
      </Link>

      <header className={styles.header}>
        <h1 className={styles.title}>Thêm khách hàng mới</h1>
      </header>

      <ThemKhachHangForm onSuccess={handleSuccess} />
    </div>
  );
}
