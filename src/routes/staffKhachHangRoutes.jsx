import { lazy } from 'react';
import RoleRoute from '../features/auth/components/RoleRoute';
import AdminLayout from '../features/shared/layout/AdminLayout';
import { ROLES } from '../utils/auth';
import RouteSuspense from './RouteSuspense';

const BatDongSanKhachHangPage = lazy(
  () => import('../features/khach-hang/pages/BatDongSanKhachHangPage'),
);
const ChiTietKhachHangPage = lazy(
  () => import('../features/khach-hang/pages/ChiTietKhachHangPage'),
);
const DanhSachKhachHangPage = lazy(
  () => import('../features/khach-hang/pages/DanhSachKhachHangPage'),
);
const DuyetKhachHangPage = lazy(() => import('../features/khach-hang/pages/DuyetKhachHangPage'));
const GoiYBatDongSanPage = lazy(() => import('../features/khach-hang/pages/GoiYBatDongSanPage'));
const NhuCauKhachHangPage = lazy(() => import('../features/khach-hang/pages/NhuCauKhachHangPage'));
const NhuCauPhuHopBdsPage = lazy(() => import('../features/khach-hang/pages/NhuCauPhuHopBdsPage'));
const SuaKhachHangPage = lazy(() => import('../features/khach-hang/pages/SuaKhachHangPage'));
const ThemKhachHangPage = lazy(() => import('../features/khach-hang/pages/ThemKhachHangPage'));

const staffKhachHangRoutes = [
  {
    path: 'admin/khach-hang',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: (
          <RouteSuspense>
            <DanhSachKhachHangPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Khách hàng', 'Danh sách'] },
      },
      {
        path: 'them-moi',
        element: (
          <RouteSuspense>
            <ThemKhachHangPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Khách hàng', 'Thêm mới'] },
      },
      {
        element: <RoleRoute allowedRoles={[ROLES.ADMIN]} />,
        children: [
          {
            path: 'cho-duyet',
            element: (
              <RouteSuspense>
                <DuyetKhachHangPage />
              </RouteSuspense>
            ),
            handle: { breadcrumb: ['Khách hàng', 'Chờ duyệt'] },
          },
        ],
      },
      {
        path: ':id',
        element: (
          <RouteSuspense>
            <ChiTietKhachHangPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Khách hàng', 'Chi tiết'] },
      },
      {
        path: ':id/nhu-cau',
        element: (
          <RouteSuspense>
            <NhuCauKhachHangPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Khách hàng', 'Nhu cầu'] },
      },
      {
        path: ':id/nhu-cau/:nhuCauId/goi-y',
        element: (
          <RouteSuspense>
            <GoiYBatDongSanPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Khách hàng', 'Nhu cầu', 'Gợi ý BĐS'] },
      },
      {
        path: ':id/bat-dong-san',
        element: (
          <RouteSuspense>
            <BatDongSanKhachHangPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Khách hàng', 'Bất động sản'] },
      },
      {
        path: ':id/bat-dong-san/:batDongSanId/nhu-cau-phu-hop',
        element: (
          <RouteSuspense>
            <NhuCauPhuHopBdsPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Khách hàng', 'Bất động sản', 'Nhu cầu phù hợp'] },
      },
      {
        element: <RoleRoute allowedRoles={[ROLES.ADMIN]} />,
        children: [
          {
            path: ':id/sua',
            element: (
              <RouteSuspense>
                <SuaKhachHangPage />
              </RouteSuspense>
            ),
            handle: { breadcrumb: ['Khách hàng', 'Chỉnh sửa'] },
          },
        ],
      },
    ],
  },
];

export default staffKhachHangRoutes;
