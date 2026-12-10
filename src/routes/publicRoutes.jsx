import { lazy } from 'react';
import { LOAI_TRANG_PHAP_LY } from '../features/chinh-sach/constants/chinhSachConfig';
import HomePage from '../features/shared/pages/HomePage';
import RouteSuspense from './RouteSuspense';

const DatMatKhauPage = lazy(() => import('../features/auth/pages/DatMatKhauPage'));
const LoginPage = lazy(() => import('../features/auth/pages/LoginPage'));
const QuenMatKhauPage = lazy(() => import('../features/auth/pages/QuenMatKhauPage'));
const BatDongSanDetailPage = lazy(
  () => import('../features/bat-dong-san/pages/BatDongSanDetailPage'),
);
const BatDongSanListPage = lazy(() => import('../features/bat-dong-san/pages/BatDongSanListPage'));
const ChinhSachDieuKhoanPage = lazy(
  () => import('../features/chinh-sach/pages/ChinhSachDieuKhoanPage'),
);
const DuAnDetailPage = lazy(() => import('../features/du-an/pages/DuAnDetailPage'));
const DuAnPage = lazy(() => import('../features/du-an/pages/DuAnPage'));
const HoTroPage = lazy(() => import('../features/ho-tro/pages/HoTroPage'));

const publicRoutes = [
  { index: true, element: <HomePage /> },
  {
    path: 'dang-nhap',
    element: (
      <RouteSuspense>
        <LoginPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'quen-mat-khau',
    element: (
      <RouteSuspense>
        <QuenMatKhauPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'dat-mat-khau',
    element: (
      <RouteSuspense>
        <DatMatKhauPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'bat-dong-san',
    element: (
      <RouteSuspense>
        <BatDongSanListPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'bat-dong-san/:id',
    element: (
      <RouteSuspense>
        <BatDongSanDetailPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'du-an',
    element: (
      <RouteSuspense>
        <DuAnPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'du-an/:id',
    element: (
      <RouteSuspense>
        <DuAnDetailPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'ho-tro',
    element: (
      <RouteSuspense>
        <HoTroPage />
      </RouteSuspense>
    ),
  },
  {
    path: 'dieu-khoan',
    element: (
      <RouteSuspense>
        <ChinhSachDieuKhoanPage loaiTrang={LOAI_TRANG_PHAP_LY.DIEU_KHOAN} />
      </RouteSuspense>
    ),
  },
  {
    path: 'chinh-sach-bao-mat',
    element: (
      <RouteSuspense>
        <ChinhSachDieuKhoanPage loaiTrang={LOAI_TRANG_PHAP_LY.CHINH_SACH_BAO_MAT} />
      </RouteSuspense>
    ),
  },
];

export default publicRoutes;
