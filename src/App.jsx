import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from 'react-router-dom';
import AuthModals from './features/auth/components/AuthModals';
import BatDongSanDetailPage from './features/bat-dong-san/pages/BatDongSanDetailPage';
import BatDongSanListPage from './features/bat-dong-san/pages/BatDongSanListPage';
import RoleRoute from './features/auth/components/RoleRoute';
import { AuthProvider } from './features/auth/context/AuthContext';
import DatMatKhauPage from './features/auth/pages/DatMatKhauPage';
import DoiMatKhauPage from './features/auth/pages/DoiMatKhauPage';
import LoginPage from './features/auth/pages/LoginPage';
import QuenMatKhauPage from './features/auth/pages/QuenMatKhauPage';
import DangTinPage from './features/bat-dong-san/pages/DangTinPage';
import QuanLyBatDongSanPage from './features/bat-dong-san/pages/QuanLyBatDongSanPage';
import TinDangCuaToiPage from './features/bat-dong-san/pages/TinDangCuaToiPage';
import BieuMauPage from './features/bieu-mau/pages/BieuMauPage';
import { LOAI_TRANG_PHAP_LY } from './features/chinh-sach/constants/chinhSachConfig';
import ChinhSachDieuKhoanPage from './features/chinh-sach/pages/ChinhSachDieuKhoanPage';
import ChucVuPage from './features/chuc-vu/pages/ChucVuPage';
import ChiTietGiaoDichPage from './features/giao-dich/pages/ChiTietGiaoDichPage';
import DanhSachGiaoDichPage from './features/giao-dich/pages/DanhSachGiaoDichPage';
import GoiYGiaoDichPage from './features/giao-dich/pages/GoiYGiaoDichPage';
import HoTroPage from './features/ho-tro/pages/HoTroPage';
import BatDongSanKhachHangPage from './features/khach-hang/pages/BatDongSanKhachHangPage';
import ChiTietKhachHangPage from './features/khach-hang/pages/ChiTietKhachHangPage';
import DanhSachKhachHangPage from './features/khach-hang/pages/DanhSachKhachHangPage';
import DuyetKhachHangPage from './features/khach-hang/pages/DuyetKhachHangPage';
import GoiYBatDongSanPage from './features/khach-hang/pages/GoiYBatDongSanPage';
import NhuCauKhachHangPage from './features/khach-hang/pages/NhuCauKhachHangPage';
import NhuCauPhuHopBdsPage from './features/khach-hang/pages/NhuCauPhuHopBdsPage';
import SuaKhachHangPage from './features/khach-hang/pages/SuaKhachHangPage';
import ThemKhachHangPage from './features/khach-hang/pages/ThemKhachHangPage';
import DanhSachNhanVienPage from './features/nhan-vien/pages/DanhSachNhanVienPage';
import ThemNhanVienPage from './features/nhan-vien/pages/ThemNhanVienPage';
import SuaNhanVienPage from './features/nhan-vien/pages/SuaNhanVienPage';
import SuaThongTinCaNhanPage from './features/nhan-vien/pages/SuaThongTinCaNhanPage';
import DanhSachNhuCauPage from './features/nhu-cau/pages/DanhSachNhuCauPage';
import GoiYBdsCuaToiPage from './features/nhu-cau/pages/GoiYBdsCuaToiPage';
import QuanLyNhuCauPage from './features/nhu-cau/pages/QuanLyNhuCauPage';
import AccountLayout from './features/shared/layout/AccountLayout';
import AdminLayout from './features/shared/layout/AdminLayout';
import Layout from './features/shared/layout/Layout';
import HomePage from './features/shared/pages/HomePage';
import NotFoundPage from './features/shared/pages/NotFoundPage';
import TongQuanPage from './features/shared/pages/TongQuanPage';
import QuanLyThongBaoPage from './features/thong-bao/pages/QuanLyThongBaoPage';
import ThongBaoPage from './features/thong-bao/pages/ThongBaoPage';
import ThongKePage from './features/thong-ke/pages/ThongKePage';
import useAuth from './hooks/useAuth';
import { ROLES } from './utils/auth';

function ThongBaoPublicOrRedirect() {
  const { hasRole } = useAuth();
  const location = useLocation();

  if (hasRole([ROLES.ADMIN, ROLES.NHAN_VIEN])) {
    return <Navigate to={`/admin/thong-bao/cua-toi${location.search}`} replace />;
  }
  return <ThongBaoPage />;
}

function RootLayout() {
  return (
    <AuthProvider>
      <ScrollRestoration />
      <Outlet />
      <AuthModals />
    </AuthProvider>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <Layout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'dang-nhap', element: <LoginPage /> },
          { path: 'quen-mat-khau', element: <QuenMatKhauPage /> },
          { path: 'dat-mat-khau', element: <DatMatKhauPage /> },
          { path: 'bat-dong-san', element: <BatDongSanListPage /> },
          { path: 'bat-dong-san/:id', element: <BatDongSanDetailPage /> },
          { path: 'ho-tro', element: <HoTroPage /> },
          {
            path: 'dieu-khoan',
            element: <ChinhSachDieuKhoanPage loaiTrang={LOAI_TRANG_PHAP_LY.DIEU_KHOAN} />,
          },
          {
            path: 'chinh-sach-bao-mat',
            element: <ChinhSachDieuKhoanPage loaiTrang={LOAI_TRANG_PHAP_LY.CHINH_SACH_BAO_MAT} />,
          },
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
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      {
        element: <RoleRoute allowedRoles={[ROLES.ADMIN, ROLES.NHAN_VIEN]} />,
        children: [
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
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
