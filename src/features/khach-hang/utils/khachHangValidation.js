const NAME_REGEX = /^[\p{L} ]+$/u;
const PHONE_REGEX = /^0\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

export const UPDATE_KHACH_HANG_FIELDS = [
  'hoTen',
  'ngaySinh',
  'gioiTinh',
  'diaChi',
  'soDienThoai',
  'email',
  'laKhMua',
];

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

export function buildUpdateKhachHangValues(khachHang) {
  return {
    hoTen: khachHang?.hoTen || '',
    ngaySinh: khachHang?.ngaySinh || '',
    gioiTinh: khachHang?.gioiTinh || '',
    diaChi: khachHang?.diaChi || '',
    soDienThoai: khachHang?.soDienThoai || '',
    email: khachHang?.email || '',
    laKhMua: Boolean(khachHang?.laKhMua),
    laKhBan: Boolean(khachHang?.laKhBan),
  };
}

export function validateUpdateKhachHangField(
  name,
  value,
  allValues = {},
  { hasAccount = false } = {},
) {
  const text = typeof value === 'string' ? value.trim() : '';

  if (name === 'hoTen') {
    if (!text) return 'Xin mời nhập đầy đủ thông tin';
    if (text.length > 45) return 'Họ và tên tối đa 45 ký tự';
    if (!NAME_REGEX.test(text)) return 'Họ và tên không được chứa ký tự đặc biệt';
    return '';
  }

  if (name === 'ngaySinh') {
    if (!text) return '';
    if (!isPastDate(text)) return 'Ngày sinh phải trong quá khứ';
    return '';
  }

  if (name === 'diaChi') {
    if (text.length > 255) return 'Địa chỉ tối đa 255 ký tự';
    return '';
  }

  if (name === 'soDienThoai') {
    if (!text) return 'Xin mời nhập đầy đủ thông tin';
    if (!PHONE_REGEX.test(text)) return 'Số điện thoại không hợp lệ';
    return '';
  }

  if (name === 'email') {
    if (!text) {
      return hasAccount ? 'Khách hàng đã có tài khoản, không thể bỏ trống email' : '';
    }
    if (text.length > 254) return 'Email tối đa 254 ký tự';
    if (!EMAIL_REGEX.test(text)) return 'Email không hợp lệ!';
    return '';
  }

  if (name === 'laKhMua' || name === 'laKhBan') {
    if (!allValues.laKhMua && !allValues.laKhBan) {
      return 'Vui lòng chọn ít nhất một loại khách hàng';
    }
    return '';
  }

  return '';
}

export function validateUpdateKhachHangForm(values, options = {}) {
  const errors = {};
  UPDATE_KHACH_HANG_FIELDS.forEach((field) => {
    const message = validateUpdateKhachHangField(field, values[field], values, options);
    if (message) {
      errors[field] = message;
    }
  });
  return errors;
}
