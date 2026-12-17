import { ROLES, hasAnyRole } from '../../../../utils/auth';

const ALL_STAFF = [ROLES.ADMIN, ROLES.NHAN_VIEN];
const ADMIN_ONLY = [ROLES.ADMIN];

const ADMIN_MENU_ITEMS = [
  {
    key: 'nhan-vien',
    label: 'Nhân viên',
    icon: 'users',
    to: '/admin/nhan-vien',
    roles: ADMIN_ONLY,
  },
  {
    key: 'chuc-vu',
    label: 'Chức vụ',
    icon: 'clipboard',
    to: '/admin/chuc-vu',
    roles: ADMIN_ONLY,
  },
  { key: 'du-an', label: 'Dự án', icon: 'building', to: '/admin/du-an', roles: ADMIN_ONLY },
  { key: 'thong-bao', label: 'Thông báo', icon: 'bell', to: '/admin/thong-bao', roles: ALL_STAFF },
  {
    key: 'khach-hang',
    label: 'Khách hàng',
    icon: 'user',
    to: '/admin/khach-hang',
    roles: ALL_STAFF,
  },
  {
    key: 'bat-dong-san',
    label: 'Bất động sản',
    icon: 'home',
    to: '/admin/bat-dong-san',
    roles: ALL_STAFF,
  },
  {
    key: 'nhu-cau',
    label: 'Nhu cầu',
    icon: 'search',
    to: '/admin/nhu-cau',
    roles: ALL_STAFF,
  },
  {
    key: 'tu-van',
    label: 'Tư vấn',
    icon: 'quote',
    to: '/admin/tu-van',
    roles: ALL_STAFF,
  },
  {
    key: 'giao-dich',
    label: 'Giao dịch',
    icon: 'swap',
    to: '/admin/giao-dich',
    roles: ALL_STAFF,
  },
  {
    key: 'bieu-mau',
    label: 'Biểu mẫu',
    icon: 'file',
    to: '/admin/bieu-mau',
    roles: ALL_STAFF,
  },
  { key: 'thong-ke', label: 'Thống kê', icon: 'chart', to: '/admin/thong-ke', roles: ADMIN_ONLY },
  { key: 'nhat-ky', label: 'Nhật ký', icon: 'clipboard', to: '/admin/nhat-ky', roles: ADMIN_ONLY },
];

export function getMenuItemsForUser(user) {
  return ADMIN_MENU_ITEMS.filter((item) => hasAnyRole(user, item.roles));
}

export default ADMIN_MENU_ITEMS;
