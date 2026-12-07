import { Navigate } from 'react-router-dom';
import RoleRoute from '../features/auth/components/RoleRoute';
import DoiMatKhauPage from '../features/auth/pages/DoiMatKhauPage';
import SuaThongTinCaNhanPage from '../features/nhan-vien/pages/SuaThongTinCaNhanPage';
import AccountLayout from '../features/shared/layout/AccountLayout';
import { ROLES } from '../utils/auth';
import ThongBaoPublicOrRedirect from './ThongBaoPublicOrRedirect';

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
          { path: 'thong-tin-ca-nhan', element: <SuaThongTinCaNhanPage /> },
          { path: 'doi-mat-khau', element: <DoiMatKhauPage /> },
        ],
      },
    ],
  },
];

export default accountRoutes;
