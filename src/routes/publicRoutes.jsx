import DatMatKhauPage from '../features/auth/pages/DatMatKhauPage';
import LoginPage from '../features/auth/pages/LoginPage';
import QuenMatKhauPage from '../features/auth/pages/QuenMatKhauPage';
import BatDongSanDetailPage from '../features/bat-dong-san/pages/BatDongSanDetailPage';
import BatDongSanListPage from '../features/bat-dong-san/pages/BatDongSanListPage';
import { LOAI_TRANG_PHAP_LY } from '../features/chinh-sach/constants/chinhSachConfig';
import ChinhSachDieuKhoanPage from '../features/chinh-sach/pages/ChinhSachDieuKhoanPage';
import DuAnPage from '../features/du-an/pages/DuAnPage';
import HoTroPage from '../features/ho-tro/pages/HoTroPage';
import HomePage from '../features/shared/pages/HomePage';

const publicRoutes = [
  { index: true, element: <HomePage /> },
  { path: 'dang-nhap', element: <LoginPage /> },
  { path: 'quen-mat-khau', element: <QuenMatKhauPage /> },
  { path: 'dat-mat-khau', element: <DatMatKhauPage /> },
  { path: 'bat-dong-san', element: <BatDongSanListPage /> },
  { path: 'bat-dong-san/:id', element: <BatDongSanDetailPage /> },
  { path: 'du-an', element: <DuAnPage /> },
  { path: 'ho-tro', element: <HoTroPage /> },
  {
    path: 'dieu-khoan',
    element: <ChinhSachDieuKhoanPage loaiTrang={LOAI_TRANG_PHAP_LY.DIEU_KHOAN} />,
  },
  {
    path: 'chinh-sach-bao-mat',
    element: <ChinhSachDieuKhoanPage loaiTrang={LOAI_TRANG_PHAP_LY.CHINH_SACH_BAO_MAT} />,
  },
];

export default publicRoutes;
