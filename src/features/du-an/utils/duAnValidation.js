import { isNoiDungEmpty } from '../../thong-bao/utils/thongBaoValidation';

export const MO_TA_NGAN_MAX_LENGTH = 300;
export const HINH_ANH_MAX = 20;

const REQUIRED_MESSAGES = {
  ten: 'Vui lòng nhập tên dự án',
  loaiHinh: 'Vui lòng chọn loại hình dự án',
  tinhTrang: 'Vui lòng chọn tình trạng dự án',
  diaChi: 'Vui lòng nhập địa chỉ',
  viTri: 'Vui lòng chọn vị trí',
};

const MAX_LENGTHS = {
  ten: [150, 'Tên dự án tối đa 150 ký tự'],
  chuDauTu: [150, 'Tên chủ đầu tư tối đa 150 ký tự'],
  diaChi: [255, 'Địa chỉ tối đa 255 ký tự'],
  moTaNgan: [MO_TA_NGAN_MAX_LENGTH, 'Mô tả ngắn tối đa 300 ký tự'],
};

const POSITIVE_FIELDS = {
  tongDienTich: ['Tổng diện tích phải lớn hơn 0', false],
  soBlock: ['Số block phải lớn hơn 0', true],
  soTang: ['Số tầng phải lớn hơn 0', true],
  soCan: ['Số căn phải lớn hơn 0', true],
  dienTichTu: ['Diện tích phải lớn hơn 0', false],
  dienTichDen: ['Diện tích phải lớn hơn 0', false],
};

const TEXT_FIELDS = ['ten', 'loaiHinh', 'chuDauTu', 'diaChi', 'viTri', 'tinhTrang', 'moTaNgan'];
const NUMBER_FIELDS = ['namBanGiao', ...Object.keys(POSITIVE_FIELDS)];

const toText = (value) => (value === null || value === undefined ? '' : String(value));
const toNumberOrNull = (value) => (String(value).trim() === '' ? null : Number(value));

export function toFormValues(duAn) {
  const values = { viDo: duAn?.viDo ?? null, kinhDo: duAn?.kinhDo ?? null };
  [...TEXT_FIELDS, ...NUMBER_FIELDS].forEach((name) => {
    values[name] = toText(duAn?.[name]);
  });
  values.noiDung = duAn?.noiDung || '';
  values.noiBat = Boolean(duAn?.noiBat);
  values.hinhAnh = [...(duAn?.hinhAnh || [])]
    .sort((a, b) => a.thuTu - b.thuTu)
    .map((item) => item.duongDan);
  return values;
}

export function validateField(name, value, values = {}) {
  const text = toText(value).trim();
  if (REQUIRED_MESSAGES[name] && !text) return REQUIRED_MESSAGES[name];
  if (MAX_LENGTHS[name] && text.length > MAX_LENGTHS[name][0]) return MAX_LENGTHS[name][1];
  if (!text) return '';
  if (name === 'namBanGiao') {
    const year = Number(text);
    return Number.isInteger(year) && year >= 1900 && year <= 2100
      ? ''
      : 'Năm bàn giao không hợp lệ';
  }
  if (POSITIVE_FIELDS[name]) {
    const [message, isInteger] = POSITIVE_FIELDS[name];
    const number = Number(text);
    if (!(number > 0) || (isInteger && !Number.isInteger(number))) return message;
  }
  if (name === 'dienTichDen' && toText(values.dienTichTu).trim()) {
    if (Number(text) < Number(values.dienTichTu)) {
      return 'Diện tích đến phải lớn hơn hoặc bằng diện tích từ';
    }
  }
  return '';
}

export function validateForm(values) {
  return [...TEXT_FIELDS, ...NUMBER_FIELDS].reduce((errors, name) => {
    const message = validateField(name, values[name], values);
    return message ? { ...errors, [name]: message } : errors;
  }, {});
}

export function buildPayload(values) {
  const payload = {
    noiDung: isNoiDungEmpty(values.noiDung) ? null : values.noiDung,
    noiBat: values.noiBat,
    hinhAnh: values.hinhAnh,
  };
  TEXT_FIELDS.forEach((name) => {
    payload[name] = values[name].trim() || null;
  });
  NUMBER_FIELDS.forEach((name) => {
    payload[name] = toNumberOrNull(values[name]);
  });
  payload.viDo = values.viDo;
  payload.kinhDo = values.kinhDo;
  return payload;
}

export function mapServerErrors(errors) {
  if (!Array.isArray(errors)) return {};
  return errors.reduce((result, item) => {
    const field = item?.field?.startsWith('hinhAnh') ? 'hinhAnh' : item?.field;
    if (!field || result[field]) return result;
    return { ...result, [field]: item.message };
  }, {});
}
