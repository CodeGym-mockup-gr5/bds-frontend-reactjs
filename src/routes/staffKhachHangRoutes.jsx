import RoleRoute from '../features/auth/components/RoleRoute';
import BatDongSanKhachHangPage from '../features/khach-hang/pages/BatDongSanKhachHangPage';
import ChiTietKhachHangPage from '../features/khach-hang/pages/ChiTietKhachHangPage';
import DanhSachKhachHangPage from '../features/khach-hang/pages/DanhSachKhachHangPage';
import DuyetKhachHangPage from '../features/khach-hang/pages/DuyetKhachHangPage';
import GoiYBatDongSanPage from '../features/khach-hang/pages/GoiYBatDongSanPage';
import NhuCauKhachHangPage from '../features/khach-hang/pages/NhuCauKhachHangPage';
import NhuCauPhuHopBdsPage from '../features/khach-hang/pages/NhuCauPhuHopBdsPage';
import SuaKhachHangPage from '../features/khach-hang/pages/SuaKhachHangPage';
import ThemKhachHangPage from '../features/khach-hang/pages/ThemKhachHangPage';
import AdminLayout from '../features/shared/layout/AdminLayout';
import { ROLES } from '../utils/auth';

const staffKhachHangRoutes = [
  {
    path: 'admin/khach-hang',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <DanhSachKhachHangPage />,
        handle: { breadcrumb: ['Khách hàng', 'Danh sách'] },
      },
      {
        path: 'them-moi',
        element: <ThemKhachHangPage />,
        handle: { breadcrumb: ['Khách hàng', 'Thêm mới'] },
      },
      {
        element: <RoleRoute allowedRoles={[ROLES.ADMIN]} />,
        children: [
          {
            path: 'cho-duyet',
            element: <DuyetKhachHangPage />,
            handle: { breadcrumb: ['Khách hàng', 'Chờ duyệt'] },
          },
        ],
      },
      {
        path: ':id',
        element: <ChiTietKhachHangPage />,
        handle: { breadcrumb: ['Khách hàng', 'Chi tiết'] },
      },
      {
        path: ':id/nhu-cau',
        element: <NhuCauKhachHangPage />,
        handle: { breadcrumb: ['Khách hàng', 'Nhu cầu'] },
      },
      {
        path: ':id/nhu-cau/:nhuCauId/goi-y',
        element: <GoiYBatDongSanPage />,
        handle: { breadcrumb: ['Khách hàng', 'Nhu cầu', 'Gợi ý BĐS'] },
      },
      {
        path: ':id/bat-dong-san',
        element: <BatDongSanKhachHangPage />,
        handle: { breadcrumb: ['Khách hàng', 'Bất động sản'] },
      },
      {
        path: ':id/bat-dong-san/:batDongSanId/nhu-cau-phu-hop',
        element: <NhuCauPhuHopBdsPage />,
        handle: { breadcrumb: ['Khách hàng', 'Bất động sản', 'Nhu cầu phù hợp'] },
      },
      {
        element: <RoleRoute allowedRoles={[ROLES.ADMIN]} />,
        children: [
          {
            path: ':id/sua',
            element: <SuaKhachHangPage />,
            handle: { breadcrumb: ['Khách hàng', 'Chỉnh sửa'] },
          },
        ],
      },
    ],
  },
];

export default staffKhachHangRoutes;
