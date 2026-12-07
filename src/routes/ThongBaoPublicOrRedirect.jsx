import { Navigate, useLocation } from 'react-router-dom';
import ThongBaoPage from '../features/thong-bao/pages/ThongBaoPage';
import useAuth from '../hooks/useAuth';
import { ROLES } from '../utils/auth';

export default function ThongBaoPublicOrRedirect() {
  const { hasRole } = useAuth();
  const location = useLocation();

  if (hasRole([ROLES.ADMIN, ROLES.NHAN_VIEN])) {
    return <Navigate to={`/admin/thong-bao/cua-toi${location.search}`} replace />;
  }
  return <ThongBaoPage />;
}
