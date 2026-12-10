import { lazy } from 'react';
import RoleRoute from '../features/auth/components/RoleRoute';
import AdminLayout from '../features/shared/layout/AdminLayout';
import { ROLES } from '../utils/auth';
import RouteSuspense from './RouteSuspense';

const ChucVuPage = lazy(() => import('../features/chuc-vu/pages/ChucVuPage'));
const DanhSachNhanVienPage = lazy(() => import('../features/nhan-vien/pages/DanhSachNhanVienPage'));
const SuaNhanVienPage = lazy(() => import('../features/nhan-vien/pages/SuaNhanVienPage'));
const ThemNhanVienPage = lazy(() => import('../features/nhan-vien/pages/ThemNhanVienPage'));
const ThongKePage = lazy(() => import('../features/thong-ke/pages/ThongKePage'));

const adminRoutes = [
  {
    element: <RoleRoute allowedRoles={[ROLES.ADMIN]} />,
    children: [
      {
        path: 'admin/nhan-vien',
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: (
              <RouteSuspense>
                <DanhSachNhanVienPage />
              </RouteSuspense>
            ),
            handle: { breadcrumb: ['Nhân viên', 'Danh sách'] },
          },
          {
            path: 'them-moi',
            element: (
              <RouteSuspense>
                <ThemNhanVienPage />
              </RouteSuspense>
            ),
            handle: { breadcrumb: ['Nhân viên', 'Thêm mới'] },
          },
          {
            path: ':id/sua',
            element: (
              <RouteSuspense>
                <SuaNhanVienPage />
              </RouteSuspense>
            ),
            handle: { breadcrumb: ['Nhân viên', 'Chỉnh sửa'] },
          },
        ],
      },
      {
        path: 'admin/chuc-vu',
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: (
              <RouteSuspense>
                <ChucVuPage />
              </RouteSuspense>
            ),
            handle: { breadcrumb: ['Chức vụ', 'Danh sách'] },
          },
        ],
      },
      {
        path: 'admin/thong-ke',
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: (
              <RouteSuspense>
                <ThongKePage />
              </RouteSuspense>
            ),
            handle: { breadcrumb: ['Thống kê'] },
          },
        ],
      },
    ],
  },
];

export default adminRoutes;
