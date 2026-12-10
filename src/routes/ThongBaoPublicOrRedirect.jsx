import { lazy } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { ROLES } from '../utils/auth';
import RouteSuspense from './RouteSuspense';

const ThongBaoPage = lazy(() => import('../features/thong-bao/pages/ThongBaoPage'));

export default function ThongBaoPublicOrRedirect() {
  const { hasRole } = useAuth();
  const location = useLocation();

  if (hasRole([ROLES.ADMIN, ROLES.NHAN_VIEN])) {
    return <Navigate to={`/admin/thong-bao/cua-toi${location.search}`} replace />;
  }
  return (
    <RouteSuspense>
      <ThongBaoPage />
    </RouteSuspense>
  );
}
