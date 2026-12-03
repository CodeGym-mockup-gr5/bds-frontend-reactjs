const NAME_REGEX = /^[\p{L} ]+$/u;
const CCCD_REGEX = /^\d{12}$/;
const PHONE_REGEX = /^0\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

const MSG_KHACH_BAN_CAN_CCCD = 'Khách bán cần có số CCCD';

export const EDITABLE_FIELDS = ['hoTen', 'ngaySinh', 'gioiTinh', 'diaChi'];
export const DINH_DANH_FIELDS = ['soDienThoai', 'email', 'soCccd'];

export function canEditKhachHangDinhDanh(profile, isKhachHang = false) {
  return Boolean(isKhachHang && profile?.coTheSuaThongTinDinhDanh === true);
}

export function getEditableFields(isKhachHang = false, canEditDinhDanh = false) {
  return isKhachHang && canEditDinhDanh
    ? [...EDITABLE_FIELDS, ...DINH_DANH_FIELDS]
    : EDITABLE_FIELDS;
}

export function buildProfileFormValues(profile, { isKhachHang = false } = {}) {
  const base = {
    hoTen: profile?.hoTen || '',
    ngaySinh: profile?.ngaySinh || '',
    gioiTinh: profile?.gioiTinh || '',
    diaChi: profile?.diaChi || '',
  };
  if (isKhachHang) {
    base.soDienThoai = profile?.soDienThoai || '';
    base.email = profile?.email || '';
    base.soCccd = profile?.soCccd || '';
  }
  return base;
}

function isPastDate(dateText) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateText || '').trim());
  if (!match) {
    return false;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const inputDate = new Date(year, month - 1, day);
  const isValidDate =
    inputDate.getFullYear() === year &&
    inputDate.getMonth() === month - 1 &&
    inputDate.getDate() === day;
  if (!isValidDate) {
    return false;
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return inputDate < today;
}

export function validateProfileField(name, value, { isKhachHang = false, isKhBan = false } = {}) {
  const text = typeof value === 'string' ? value.trim() : '';

  if (name === 'hoTen') {
    if (!text) return 'Xin mời nhập đầy đủ thông tin';
    if (text.length > 45) return 'Họ và tên tối đa 45 ký tự';
    if (!NAME_REGEX.test(text)) return 'Họ và tên không được chứa ký tự đặc biệt';
    return '';
  }

  if (name === 'ngaySinh') {
    if (!text) return isKhachHang ? '' : 'Xin mời nhập đầy đủ thông tin';
    if (!isPastDate(text)) return 'Ngày sinh phải trong quá khứ';
    return '';
  }

  if (name === 'gioiTinh') {
    if (!text) return isKhachHang ? '' : 'Xin mời nhập đầy đủ thông tin';
    if (text !== 'NAM' && text !== 'NU') return 'Xin mời nhập đầy đủ thông tin';
    return '';
  }

  if (name === 'diaChi') {
    if (!text) return isKhachHang ? '' : 'Xin mời nhập đầy đủ thông tin';
    if (text.length > 255) return 'Địa chỉ tối đa 255 ký tự';
    return '';
  }

  if (name === 'soDienThoai') {
    if (!text) return 'Xin mời nhập đầy đủ thông tin';
    if (!PHONE_REGEX.test(text)) return 'Số điện thoại không hợp lệ';
    return '';
  }

  if (name === 'email') {
    if (!text) return 'Xin mời nhập đầy đủ thông tin';
    if (text.length > 254) return 'Email tối đa 254 ký tự';
    if (!EMAIL_REGEX.test(text)) return 'Email không hợp lệ';
    return '';
  }

  if (name === 'soCccd') {
    if (!text) return isKhBan ? MSG_KHACH_BAN_CAN_CCCD : '';
    if (!CCCD_REGEX.test(text)) return 'Số CCCD gồm đúng 12 chữ số';
    return '';
  }

  return '';
}

export function validateAllProfileFields(
  values,
  { isKhachHang = false, canEditDinhDanh = false, isKhBan = false } = {},
) {
  const errors = {};
  getEditableFields(isKhachHang, canEditDinhDanh).forEach((field) => {
    const message = validateProfileField(field, values[field], { isKhachHang, isKhBan });
    if (message) {
      errors[field] = message;
    }
  });
  return errors;
}
