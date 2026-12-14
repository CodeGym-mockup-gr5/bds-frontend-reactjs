import { lazy } from 'react';
import RoleRoute from '../features/auth/components/RoleRoute';
import AdminLayout from '../features/shared/layout/AdminLayout';
import { ROLES } from '../utils/auth';
import adminRoutes from './adminRoutes';
import RouteSuspense from './RouteSuspense';
import staffKhachHangRoutes from './staffKhachHangRoutes';

const QuanLyBatDongSanPage = lazy(
  () => import('../features/bat-dong-san/pages/QuanLyBatDongSanPage'),
);
const BieuMauPage = lazy(() => import('../features/bieu-mau/pages/BieuMauPage'));
const ChiTietGiaoDichPage = lazy(() => import('../features/giao-dich/pages/ChiTietGiaoDichPage'));
const DanhSachGiaoDichPage = lazy(() => import('../features/giao-dich/pages/DanhSachGiaoDichPage'));
const GoiYGiaoDichPage = lazy(() => import('../features/giao-dich/pages/GoiYGiaoDichPage'));
const QuanLyNhuCauPage = lazy(() => import('../features/nhu-cau/pages/QuanLyNhuCauPage'));
const TongQuanPage = lazy(() => import('../features/shared/pages/TongQuanPage'));
const QuanLyThongBaoPage = lazy(() => import('../features/thong-bao/pages/QuanLyThongBaoPage'));
const ThongBaoPage = lazy(() => import('../features/thong-bao/pages/ThongBaoPage'));
const TuVanPage = lazy(() => import('../features/hoi-thoai/pages/TuVanPage'));

const staffPageRoutes = [
  {
    path: 'admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: (
          <RouteSuspense>
            <TongQuanPage />
          </RouteSuspense>
        ),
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
        element: (
          <RouteSuspense>
            <ThongBaoPage />
          </RouteSuspense>
        ),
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
        element: (
          <RouteSuspense>
            <QuanLyThongBaoPage />
          </RouteSuspense>
        ),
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
        element: (
          <RouteSuspense>
            <BieuMauPage />
          </RouteSuspense>
        ),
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
        element: (
          <RouteSuspense>
            <QuanLyBatDongSanPage />
          </RouteSuspense>
        ),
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
        element: (
          <RouteSuspense>
            <QuanLyNhuCauPage />
          </RouteSuspense>
        ),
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
        element: (
          <RouteSuspense>
            <DanhSachGiaoDichPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Giao dịch', 'Danh sách'] },
      },
      {
        path: 'goi-y',
        element: (
          <RouteSuspense>
            <GoiYGiaoDichPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Giao dịch', 'Gợi ý'] },
      },
      {
        path: ':id',
        element: (
          <RouteSuspense>
            <ChiTietGiaoDichPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Giao dịch', 'Chi tiết'] },
      },
    ],
  },
  {
    path: 'admin/tu-van',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: (
          <RouteSuspense>
            <TuVanPage />
          </RouteSuspense>
        ),
        handle: { breadcrumb: ['Tư vấn'] },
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
