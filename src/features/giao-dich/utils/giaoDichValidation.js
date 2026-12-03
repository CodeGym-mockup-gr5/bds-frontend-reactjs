/*
 * Create form checks (SRS 5.8.3). Messages are the same as the backend GiaoDichRequest and
 * GiaoDichService so the user sees one wording whether the check runs here or on the server.
 */
export const MSG_CHUA_NHAP_DU = 'Chưa nhập đủ thông tin';
export const MSG_SO_TIEN = 'Số tiền chỉ được nhập số. Xin mời nhập lại';
export const MSG_SO_TIEN_DUONG = 'Số tiền phải lớn hơn 0. Xin mời nhập lại';
export const MSG_NGAY_GD = 'Ngày giao dịch không được sau ngày hôm nay';
export const MSG_TY_LE = 'Tỉ lệ hoa hồng phải từ 0 đến 100, tối đa 2 chữ số thập phân';
export const MSG_MO_TA_DAI = 'Mô tả tối đa 255 ký tự';
export const MSG_BEN_MUA_KHONG_HOP_LE = 'Bên mua không hợp lệ. Xin mời nhập lại';
export const MSG_BEN_BAN_KHONG_HOP_LE = 'Bên bán không hợp lệ. Xin mời nhập lại';
export const MSG_BDS_KHONG_HOP_LE = 'Mã bất động sản không hợp lệ. Xin mời nhập lại';
export const MSG_BDS_DA_BAN = 'Bất động sản đã bán. Xin mời chọn bất động sản khác';
export const MSG_NHAN_VIEN_KHONG_HOP_LE = 'Nhân viên không hợp lệ. Xin mời chọn lại';
export const MSG_CHI_TAO_CHO_MINH = 'Chỉ Admin được chọn nhân viên khác cho giao dịch';

export const SO_TIEN_MAX_DIGITS = 15;
export const MO_TA_MAX_LENGTH = 255;

const TY_LE_PATTERN = /^\d{1,3}([.,]\d{1,2})?$/;
const MUI_GIO_VN = 'Asia/Ho_Chi_Minh';

/** Today in Vietnam time as yyyy-MM-dd, the same rule the backend uses for the transaction date. */
export function homNay() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: MUI_GIO_VN }).format(new Date());
}

/** "1,5" or "1.5" becomes "1.5"; anything that is not a valid rate is returned unchanged. */
export function chuanHoaTyLe(text) {
  return String(text ?? '')
    .trim()
    .replace(',', '.');
}

function laTyLeHopLe(text) {
  const value = String(text ?? '').trim();
  if (!TY_LE_PATTERN.test(value)) {
    return false;
  }
  const number = Number(chuanHoaTyLe(value));
  return number >= 0 && number <= 100;
}

/**
 * @param form create form state; soTien holds digits only
 * @returns map of field name to message; empty when the form can be sent
 */
export function validateGiaoDichForm(form, today = homNay()) {
  const errors = {};

  if (!form.bds) {
    errors.bds = MSG_CHUA_NHAP_DU;
  }
  if (!form.khMua) {
    errors.khMua = MSG_CHUA_NHAP_DU;
  } else if (form.bds && form.khMua.id === form.bds.khachHangId) {
    errors.khMua = MSG_BEN_MUA_KHONG_HOP_LE;
  }

  if (!form.soTien) {
    errors.soTien = MSG_CHUA_NHAP_DU;
  } else if (!/^\d+$/.test(form.soTien)) {
    errors.soTien = MSG_SO_TIEN;
  } else if (/^0+$/.test(form.soTien)) {
    errors.soTien = MSG_SO_TIEN_DUONG;
  }

  if (!form.ngayGd) {
    errors.ngayGd = MSG_CHUA_NHAP_DU;
  } else if (form.ngayGd > today) {
    errors.ngayGd = MSG_NGAY_GD;
  }

  if (!String(form.tyLeHoaHong ?? '').trim()) {
    errors.tyLeHoaHong = MSG_CHUA_NHAP_DU;
  } else if (!laTyLeHopLe(form.tyLeHoaHong)) {
    errors.tyLeHoaHong = MSG_TY_LE;
  }

  if (form.moTa && form.moTa.trim().length > MO_TA_MAX_LENGTH) {
    errors.moTa = MSG_MO_TA_DAI;
  }

  return errors;
}

export function coTruongThieu(errors) {
  return Object.values(errors).includes(MSG_CHUA_NHAP_DU);
}

/* Server field names and business messages mapped to the form field that shows them. */
const SERVER_FIELD = {
  nhanVienId: 'nhanVien',
  khMuaId: 'khMua',
  khBanId: 'bds',
  maBds: 'bds',
  soTien: 'soTien',
  ngayGd: 'ngayGd',
  tyLeHoaHong: 'tyLeHoaHong',
  tinhTrang: 'tinhTrang',
  moTa: 'moTa',
};

const MESSAGE_FIELD = {
  [MSG_BEN_MUA_KHONG_HOP_LE]: 'khMua',
  [MSG_BEN_BAN_KHONG_HOP_LE]: 'bds',
  [MSG_BDS_KHONG_HOP_LE]: 'bds',
  [MSG_BDS_DA_BAN]: 'bds',
  [MSG_SO_TIEN]: 'soTien',
  [MSG_SO_TIEN_DUONG]: 'soTien',
  [MSG_NGAY_GD]: 'ngayGd',
  [MSG_TY_LE]: 'tyLeHoaHong',
  [MSG_MO_TA_DAI]: 'moTa',
  [MSG_NHAN_VIEN_KHONG_HOP_LE]: 'nhanVien',
  [MSG_CHI_TAO_CHO_MINH]: 'nhanVien',
};

/**
 * @returns {{ fieldErrors: object, message: string }} errors to show next to fields, and a message for
 *   the banner when the server error does not belong to one field
 */
export function mapServerErrors(error, fallback) {
  const data = error?.response?.data;
  const fieldErrors = {};

  if (Array.isArray(data?.errors)) {
    data.errors.forEach((item) => {
      const field = SERVER_FIELD[item?.field];
      if (field && !fieldErrors[field]) {
        fieldErrors[field] = item.message;
      }
    });
  }

  const message = data?.message || '';
  const fieldOfMessage = MESSAGE_FIELD[message];
  if (fieldOfMessage && !fieldErrors[fieldOfMessage]) {
    fieldErrors[fieldOfMessage] = message;
  }

  const hasFieldError = Object.keys(fieldErrors).length > 0;
  return {
    fieldErrors,
    message: hasFieldError && message !== MSG_CHUA_NHAP_DU ? '' : message || fallback,
  };
}
