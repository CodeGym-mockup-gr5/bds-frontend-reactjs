export const GIAO_DICH_QUERY_KEY = 'danh-sach-giao-dich';

export const CHI_TIET_GIAO_DICH_QUERY_KEY = 'chi-tiet-giao-dich';

// Create form: property suggestions and the detail of the chosen property.
export const BDS_PICKER_QUERY_KEY = 'giao-dich-tim-bds';
export const BDS_DA_CHON_QUERY_KEY = 'giao-dich-bds-da-chon';

export const GIAO_DICH_LIST_PATH = '/admin/giao-dich';

// SRS 5.8.5: suggested pairs of an approved demand and a property for sale.
export const GOI_Y_QUERY_KEY = 'goi-y-giao-dich';
export const GOI_Y_PATH = '/admin/giao-dich/goi-y';
export const GOI_Y_PAGE_SIZE = 10;
export const DIEM_TOI_THIEU = 60;
export const DIEM_OPTIONS = [60, 70, 80, 90, 100];
export const EMPTY_GOI_Y_FILTER = {
  loaiBds: '',
  viTri: '',
  diemToiThieu: String(DIEM_TOI_THIEU),
};

// Q30: 20 rows per page, pagination is hidden when there are fewer rows.
export const GIAO_DICH_PAGE_SIZE = 20;

export const TU_KHOA_MAX_LENGTH = 100;

export const TINH_TRANG_GIAO_DICH = {
  DANG_XU_LY: { label: 'Đang xử lý', tone: 'warning' },
  THANH_CONG: { label: 'Thành công', tone: 'success' },
  THAT_BAI: { label: 'Thất bại', tone: 'danger' },
};

export const TINH_TRANG_FILTER_OPTIONS = [
  { value: '', label: 'Tất cả tình trạng' },
  ...Object.entries(TINH_TRANG_GIAO_DICH).map(([value, { label }]) => ({ value, label })),
];

export const EMPTY_FILTER = {
  tuKhoa: '',
  tinhTrang: '',
  tuNgay: '',
  denNgay: '',
};

export const MSG_KHOANG_NGAY = 'Đến ngày phải bằng hoặc sau Từ ngày';

export const EMPTY_VALUE = '-';
