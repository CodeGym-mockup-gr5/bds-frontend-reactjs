import RoleRoute from '../features/auth/components/RoleRoute';
import QuanLyBatDongSanPage from '../features/bat-dong-san/pages/QuanLyBatDongSanPage';
import BieuMauPage from '../features/bieu-mau/pages/BieuMauPage';
import ChiTietGiaoDichPage from '../features/giao-dich/pages/ChiTietGiaoDichPage';
import DanhSachGiaoDichPage from '../features/giao-dich/pages/DanhSachGiaoDichPage';
import GoiYGiaoDichPage from '../features/giao-dich/pages/GoiYGiaoDichPage';
import QuanLyNhuCauPage from '../features/nhu-cau/pages/QuanLyNhuCauPage';
import AdminLayout from '../features/shared/layout/AdminLayout';
import TongQuanPage from '../features/shared/pages/TongQuanPage';
import QuanLyThongBaoPage from '../features/thong-bao/pages/QuanLyThongBaoPage';
import ThongBaoPage from '../features/thong-bao/pages/ThongBaoPage';
import { ROLES } from '../utils/auth';
import adminRoutes from './adminRoutes';
import staffKhachHangRoutes from './staffKhachHangRoutes';

const staffPageRoutes = [
  {
    path: 'admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <TongQuanPage />,
        handle: { breadcrumb: ['Tổng quan'] },
      },
    ],
  },
  {
    path: 'admin/thong-bao/cua-toi',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <ThongBaoPage />,
        handle: { breadcrumb: ['Thông báo', 'Thông báo của tôi'] },
      },
    ],
  },
  {
    path: 'admin/thong-bao',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <QuanLyThongBaoPage />,
        handle: { breadcrumb: ['Thông báo', 'Danh sách'] },
      },
    ],
  },
  {
    path: 'admin/bieu-mau',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <BieuMauPage />,
        handle: { breadcrumb: ['Biểu mẫu', 'Danh sách'] },
      },
    ],
  },
  {
    path: 'admin/bat-dong-san',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <QuanLyBatDongSanPage />,
        handle: { breadcrumb: ['Bất động sản', 'Danh sách'] },
      },
    ],
  },
  {
    path: 'admin/nhu-cau',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <QuanLyNhuCauPage />,
        handle: { breadcrumb: ['Nhu cầu', 'Danh sách'] },
      },
    ],
  },
  {
    path: 'admin/giao-dich',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <DanhSachGiaoDichPage />,
        handle: { breadcrumb: ['Giao dịch', 'Danh sách'] },
      },
      {
        path: 'goi-y',
        element: <GoiYGiaoDichPage />,
        handle: { breadcrumb: ['Giao dịch', 'Gợi ý'] },
      },
      {
        path: ':id',
        element: <ChiTietGiaoDichPage />,
        handle: { breadcrumb: ['Giao dịch', 'Chi tiết'] },
      },
    ],
  },
];

const staffRoutes = [
  {
    element: <RoleRoute allowedRoles={[ROLES.ADMIN, ROLES.NHAN_VIEN]} />,
    children: [...staffPageRoutes, ...staffKhachHangRoutes, ...adminRoutes],
  },
];

export default staffRoutes;
