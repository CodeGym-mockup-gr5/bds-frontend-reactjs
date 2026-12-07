import RoleRoute from '../features/auth/components/RoleRoute';
import DangTinPage from '../features/bat-dong-san/pages/DangTinPage';
import TinDangCuaToiPage from '../features/bat-dong-san/pages/TinDangCuaToiPage';
import DanhSachNhuCauPage from '../features/nhu-cau/pages/DanhSachNhuCauPage';
import GoiYBdsCuaToiPage from '../features/nhu-cau/pages/GoiYBdsCuaToiPage';
import AccountLayout from '../features/shared/layout/AccountLayout';
import HomePage from '../features/shared/pages/HomePage';
import { ROLES } from '../utils/auth';

const customerRoutes = [
  {
    element: <RoleRoute allowedRoles={[ROLES.KHACH_HANG]} />,
    children: [
      { path: 'khach-hang', element: <HomePage /> },
      {
        element: <AccountLayout />,
        children: [
          { path: 'tin-dang-cua-toi', element: <TinDangCuaToiPage /> },
          { path: 'nhu-cau-cua-toi', element: <DanhSachNhuCauPage /> },
          { path: 'nhu-cau-cua-toi/:nhuCauId/goi-y', element: <GoiYBdsCuaToiPage /> },
        ],
      },
      { path: 'dang-tin', element: <DangTinPage /> },
    ],
  },
];

export default customerRoutes;
