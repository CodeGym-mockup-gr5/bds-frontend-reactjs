const NAME_REGEX = /^[\p{L} ]+$/u;
const PHONE_REGEX = /^0\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const CCCD_REGEX = /^\d{12}$/;
const USERNAME_REGEX = /^[A-Za-z0-9._-]+$/;

export const UPDATE_KHACH_HANG_FIELDS = [
  'hoTen',
  'ngaySinh',
  'gioiTinh',
  'diaChi',
  'soDienThoai',
  'email',
  'soCccd',
  'laKhMua',
];

export const CREATE_KHACH_HANG_FIELDS = [
  'hoTen',
  'ngaySinh',
  'gioiTinh',
  'diaChi',
  'soDienThoai',
  'email',
  'soCccd',
  'tenDangNhap',
  'laKhMua',
];

export const CREATE_KHACH_HANG_INITIAL_VALUES = {
  hoTen: '',
  ngaySinh: '',
  gioiTinh: '',
  diaChi: '',
  soDienThoai: '',
  email: '',
  soCccd: '',
  tenDangNhap: '',
  laKhMua: true,
  laKhBan: false,
};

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
    soCccd: khachHang?.soCccd || '',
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

  if (name === 'soCccd') {
    if (!text) {
      return allValues.laKhBan ? 'Khách bán cần có số CCCD' : '';
    }
    if (!CCCD_REGEX.test(text)) return 'Số CCCD gồm đúng 12 chữ số';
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

export function validateCreateKhachHangField(name, value, allValues = {}) {
  const text = typeof value === 'string' ? value.trim() : '';

  if (name === 'tenDangNhap') {
    if (!text) return '';
    if (text.length < 4 || text.length > 50) return 'Tên đăng nhập từ 4 đến 50 ký tự';
    if (!USERNAME_REGEX.test(text)) {
      return 'Tên đăng nhập chỉ gồm chữ, số, dấu chấm, gạch ngang, gạch dưới';
    }
    return '';
  }

  if (name === 'email') {
    const hasUsername = Boolean(String(allValues.tenDangNhap || '').trim());
    if (!text) {
      return hasUsername ? 'Vui lòng nhập email khi tạo tài khoản đăng nhập' : '';
    }
    if (text.length > 254) return 'Email tối đa 254 ký tự';
    if (!EMAIL_REGEX.test(text)) return 'Email không hợp lệ!';
    return '';
  }

  return validateUpdateKhachHangField(name, value, allValues);
}

export function validateCreateKhachHangForm(values) {
  const errors = {};
  CREATE_KHACH_HANG_FIELDS.forEach((field) => {
    const message = validateCreateKhachHangField(field, values[field], values);
    if (message) {
      errors[field] = message;
    }
  });
  return errors;
}
