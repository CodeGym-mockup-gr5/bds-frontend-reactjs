export const GIAO_DICH_QUERY_KEY = 'danh-sach-giao-dich';

export const GIAO_DICH_LIST_PATH = '/admin/giao-dich';

export function giaoDichDetailPath(id) {
  return `${GIAO_DICH_LIST_PATH}/${id}`;
}

export const GIAO_DICH_PAGE_SIZE = 10;

export const TU_KHOA_MAX_LENGTH = 100;

export const TINH_TRANG_GIAO_DICH = {
  DANG_XU_LY: { label: 'Đang xử lý', tone: 'warning' },
  THANH_CONG: { label: 'Thành công', tone: 'success' },
  THAT_BAI: { label: 'Thất bại', tone: 'danger' },
};

export const EMPTY_VALUE = '—';
