import RoleRoute from '../features/auth/components/RoleRoute';
import ChucVuPage from '../features/chuc-vu/pages/ChucVuPage';
import DanhSachNhanVienPage from '../features/nhan-vien/pages/DanhSachNhanVienPage';
import SuaNhanVienPage from '../features/nhan-vien/pages/SuaNhanVienPage';
import ThemNhanVienPage from '../features/nhan-vien/pages/ThemNhanVienPage';
import AdminLayout from '../features/shared/layout/AdminLayout';
import ThongKePage from '../features/thong-ke/pages/ThongKePage';
import { ROLES } from '../utils/auth';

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
            element: <DanhSachNhanVienPage />,
            handle: { breadcrumb: ['Nhân viên', 'Danh sách'] },
          },
          {
            path: 'them-moi',
            element: <ThemNhanVienPage />,
            handle: { breadcrumb: ['Nhân viên', 'Thêm mới'] },
          },
          {
            path: ':id/sua',
            element: <SuaNhanVienPage />,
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
            element: <ChucVuPage />,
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
            element: <ThongKePage />,
            handle: { breadcrumb: ['Thống kê'] },
          },
        ],
      },
    ],
  },
];

export default adminRoutes;
