import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import RoleRoute from '../features/auth/components/RoleRoute';
import AccountLayout from '../features/shared/layout/AccountLayout';
import { ROLES } from '../utils/auth';
import RouteSuspense from './RouteSuspense';
import ThongBaoPublicOrRedirect from './ThongBaoPublicOrRedirect';

const DoiMatKhauPage = lazy(() => import('../features/auth/pages/DoiMatKhauPage'));
const SuaThongTinCaNhanPage = lazy(
  () => import('../features/nhan-vien/pages/SuaThongTinCaNhanPage'),
);

const accountRoutes = [
  {
    element: <RoleRoute allowedRoles={[ROLES.NHAN_VIEN, ROLES.ADMIN]} />,
    children: [{ path: 'nhan-vien', element: <Navigate to="/admin" replace /> }],
  },
  {
    element: <RoleRoute allowedRoles={[ROLES.KHACH_HANG, ROLES.NHAN_VIEN, ROLES.ADMIN]} />,
    children: [
      { path: 'thong-bao', element: <ThongBaoPublicOrRedirect /> },
      {
        element: <AccountLayout />,
        children: [
          {
            path: 'thong-tin-ca-nhan',
            element: (
              <RouteSuspense>
                <SuaThongTinCaNhanPage />
              </RouteSuspense>
            ),
          },
          {
            path: 'doi-mat-khau',
            element: (
              <RouteSuspense>
                <DoiMatKhauPage />
              </RouteSuspense>
            ),
          },
        ],
      },
    ],
  },
];

export default accountRoutes;
