export const NHAT_KY_QUERY_KEY = 'danh-sach-nhat-ky';

export const NHAT_KY_PAGE_SIZE = 20;

export const TU_KHOA_MAX_LENGTH = 100;

export const REQUEST_ID_SHORT_LENGTH = 8;

export const HANH_DONG_LABELS = {
  DANG_NHAP_THANH_CONG: 'Đăng nhập thành công',
  DANG_NHAP_THAT_BAI: 'Đăng nhập thất bại',
  QUEN_MAT_KHAU: 'Quên mật khẩu',
  DOI_MAT_KHAU: 'Đổi mật khẩu',
  TAO_GIAO_DICH: 'Tạo giao dịch',
  SUA_GIAO_DICH: 'Sửa giao dịch',
  XOA_GIAO_DICH: 'Xóa giao dịch',
  GIAO_DICH_THANH_CONG: 'Giao dịch thành công',
  DUYET_KHACH_HANG: 'Duyệt khách hàng',
  TU_CHOI_KHACH_HANG: 'Từ chối khách hàng',
  DUYET_NHU_CAU: 'Duyệt nhu cầu',
  TU_CHOI_NHU_CAU: 'Từ chối nhu cầu',
  XOA_BAT_DONG_SAN: 'Xóa bất động sản',
  XOA_KHACH_HANG: 'Xóa khách hàng',
  XOA_NHAN_VIEN: 'Xóa nhân viên',
  LOI_HE_THONG: 'Lỗi hệ thống',
};

export const HANH_DONG_DANGER = ['DANG_NHAP_THAT_BAI', 'LOI_HE_THONG'];

export const HANH_DONG_FILTER_OPTIONS = [
  { value: '', label: 'Tất cả hành động' },
  ...Object.entries(HANH_DONG_LABELS).map(([value, label]) => ({ value, label })),
];

export const VAI_TRO_LABELS = {
  ADMIN: 'Admin',
  NHAN_VIEN: 'Nhân viên',
  KHACH_HANG: 'Khách hàng',
};

export const EMPTY_FILTER = {
  hanhDong: '',
  tuNgay: '',
  denNgay: '',
  tuKhoa: '',
};

export const MSG_KHOANG_NGAY = 'Đến ngày phải bằng hoặc sau Từ ngày';

export const EMPTY_VALUE = '-';
