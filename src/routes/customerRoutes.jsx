import { lazy } from 'react';
import RoleRoute from '../features/auth/components/RoleRoute';
import AccountLayout from '../features/shared/layout/AccountLayout';
import HomePage from '../features/shared/pages/HomePage';
import { ROLES } from '../utils/auth';
import RouteSuspense from './RouteSuspense';

const DangTinPage = lazy(() => import('../features/bat-dong-san/pages/DangTinPage'));
const TinDangCuaToiPage = lazy(() => import('../features/bat-dong-san/pages/TinDangCuaToiPage'));
const DanhSachNhuCauPage = lazy(() => import('../features/nhu-cau/pages/DanhSachNhuCauPage'));
const GoiYBdsCuaToiPage = lazy(() => import('../features/nhu-cau/pages/GoiYBdsCuaToiPage'));
const TinNhanTuVanPage = lazy(() => import('../features/hoi-thoai/pages/TinNhanTuVanPage'));

const customerRoutes = [
  {
    element: <RoleRoute allowedRoles={[ROLES.KHACH_HANG]} />,
    children: [
      { path: 'khach-hang', element: <HomePage /> },
      {
        element: <AccountLayout />,
        children: [
          {
            path: 'tin-dang-cua-toi',
            element: (
              <RouteSuspense>
                <TinDangCuaToiPage />
              </RouteSuspense>
            ),
          },
          {
            path: 'nhu-cau-cua-toi',
            element: (
              <RouteSuspense>
                <DanhSachNhuCauPage />
              </RouteSuspense>
            ),
          },
          {
            path: 'nhu-cau-cua-toi/:nhuCauId/goi-y',
            element: (
              <RouteSuspense>
                <GoiYBdsCuaToiPage />
              </RouteSuspense>
            ),
          },
          {
            path: 'tin-nhan-tu-van',
            element: (
              <RouteSuspense>
                <TinNhanTuVanPage />
              </RouteSuspense>
            ),
          },
        ],
      },
      {
        path: 'dang-tin',
        element: (
          <RouteSuspense>
            <DangTinPage />
          </RouteSuspense>
        ),
      },
    ],
  },
];

export default customerRoutes;
