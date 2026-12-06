import { parseArea } from '../../bat-dong-san/utils/dangTinValidation';
import { groupThousands } from '../../../utils/format';
import {
  KHOANG_GIA_PRESETS,
  NHU_CAU_GHI_CHU_MAX_LENGTH,
  NHU_CAU_GIA_MAX_DIGITS,
} from '../constants/nhuCauOptions';

export const INITIAL_VALUES = {
  loaiBds: '',
  viTri: '',
  dienTichMin: '',
  dienTichMax: '',
  giaMin: '',
  giaMax: '',
  ghiChu: '',
};

export const FORM_FIELDS = Object.keys(INITIAL_VALUES);

export const RANGE_PAIRS = {
  dienTichMin: 'dienTichMax',
  giaMin: 'giaMax',
};

const DIEN_TICH_RANGE_ERROR = 'Diện tích tối đa phải lớn hơn hoặc bằng diện tích tối thiểu';
const GIA_RANGE_ERROR = 'Giá tối đa phải lớn hơn hoặc bằng giá tối thiểu';

const FIELD_LABELS = {
  dienTichMin: 'Diện tích tối thiểu',
  dienTichMax: 'Diện tích tối đa',
  giaMin: 'Giá tối thiểu',
  giaMax: 'Giá tối đa',
};

function trimmed(value) {
  return String(value ?? '').trim();
}

export function toPriceDigits(rawValue) {
  return String(rawValue ?? '')
    .replace(/\D/g, '')
    .replace(/^0+(?=\d)/, '');
}

export function formatPriceDigits(digits) {
  return digits ? groupThousands(digits) : '';
}

function parsePriceDigits(digits) {
  if (!digits || digits.length > NHU_CAU_GIA_MAX_DIGITS) return null;
  const number = Number(digits);
  return number > 0 ? number : null;
}

function validateDienTich(name, value) {
  const text = trimmed(value);
  const label = FIELD_LABELS[name];
  if (!text) return `Vui lòng nhập ${label.toLowerCase()}`;
  const asNumber = Number(text.replace(',', '.'));
  if (Number.isFinite(asNumber) && asNumber <= 0) return `${label} phải lớn hơn 0`;
  if (parseArea(text) === null) {
    return `${label} không quá 99.999.999 m² và tối đa 2 chữ số thập phân`;
  }
  return '';
}

function validateGia(name, value) {
  const digits = trimmed(value);
  const label = FIELD_LABELS[name];
  if (!digits) return `Vui lòng nhập ${label.toLowerCase()}`;
  if (digits.length > NHU_CAU_GIA_MAX_DIGITS) {
    return `${label} không quá ${NHU_CAU_GIA_MAX_DIGITS} chữ số`;
  }
  if (Number(digits) <= 0) return `${label} phải lớn hơn 0`;
  return '';
}

function validateRange(values, minName, maxName, parse, message) {
  const min = parse(values[minName]);
  const max = parse(values[maxName]);
  return min !== null && max !== null && max < min ? message : '';
}

export function validateField(name, values) {
  switch (name) {
    case 'loaiBds':
      return values.loaiBds ? '' : 'Vui lòng chọn loại bất động sản';
    case 'viTri':
      return values.viTri ? '' : 'Vui lòng chọn vị trí';
    case 'dienTichMin':
      return validateDienTich(name, values[name]);
    case 'dienTichMax':
      return (
        validateDienTich(name, values[name]) ||
        validateRange(values, 'dienTichMin', 'dienTichMax', parseArea, DIEN_TICH_RANGE_ERROR)
      );
    case 'giaMin':
      return validateGia(name, values[name]);
    case 'giaMax':
      return (
        validateGia(name, values[name]) ||
        validateRange(values, 'giaMin', 'giaMax', parsePriceDigits, GIA_RANGE_ERROR)
      );
    case 'ghiChu':
      return trimmed(values.ghiChu).length > NHU_CAU_GHI_CHU_MAX_LENGTH
        ? `Ghi chú tối đa ${NHU_CAU_GHI_CHU_MAX_LENGTH} ký tự`
        : '';
    default:
      return '';
  }
}

export function validateValues(values) {
  return FORM_FIELDS.reduce((result, name) => {
    const message = validateField(name, values);
    return message ? { ...result, [name]: message } : result;
  }, {});
}

function toInputText(value) {
  return value === null || value === undefined ? '' : String(value);
}

export function toFormValues(nhuCau) {
  if (!nhuCau) return INITIAL_VALUES;
  return {
    loaiBds: toInputText(nhuCau.loaiBds),
    viTri: toInputText(nhuCau.viTri),
    dienTichMin: toInputText(nhuCau.dienTichMin),
    dienTichMax: toInputText(nhuCau.dienTichMax),
    giaMin: toPriceDigits(toInputText(nhuCau.giaMin)),
    giaMax: toPriceDigits(toInputText(nhuCau.giaMax)),
    ghiChu: toInputText(nhuCau.ghiChu),
  };
}

export function buildPayload(values) {
  const ghiChu = trimmed(values.ghiChu);
  return {
    loaiBds: values.loaiBds,
    viTri: values.viTri,
    dienTichMin: parseArea(values.dienTichMin),
    dienTichMax: parseArea(values.dienTichMax),
    giaMin: parsePriceDigits(values.giaMin),
    giaMax: parsePriceDigits(values.giaMax),
    ghiChu: ghiChu || null,
  };
}

function normalizeForCompare(name, value) {
  const text = trimmed(value);
  if (name === 'dienTichMin' || name === 'dienTichMax') {
    const area = parseArea(text);
    return area === null ? text : area;
  }
  if (name === 'giaMin' || name === 'giaMax') {
    const digits = toPriceDigits(text);
    return digits ? Number(digits) : '';
  }
  return text;
}

export function hasFormChanges(values, initialValues) {
  return FORM_FIELDS.some(
    (name) =>
      normalizeForCompare(name, values[name]) !== normalizeForCompare(name, initialValues[name]),
  );
}

export function findMatchingPreset(values) {
  const preset = KHOANG_GIA_PRESETS.find(
    (item) => String(item.min) === values.giaMin && String(item.max) === values.giaMax,
  );
  return preset ? preset.key : '';
}

function resolveServerField(field) {
  if (FORM_FIELDS.includes(field)) return field;
  const name = field.toLowerCase();
  if (name.includes('dientich')) return 'dienTichMax';
  if (name.includes('gia')) return 'giaMax';
  return '';
}

export function mapServerErrors(responseErrors) {
  const fieldErrors = {};
  const unmatched = [];
  (Array.isArray(responseErrors) ? responseErrors : []).forEach((item) => {
    const message = item?.message;
    if (!message) return;
    const field = resolveServerField(typeof item.field === 'string' ? item.field : '');
    if (field) {
      fieldErrors[field] = fieldErrors[field] || message;
    } else {
      unmatched.push(message);
    }
  });
  return { fieldErrors, unmatched };
}
