import { findFieldError } from '../../../utils/apiError';
import { RANGE_ERROR_MESSAGE } from '../constants/batDongSanList';
import { QUAN_LY_BDS_MAX_CODE_LENGTH, QUAN_LY_BDS_PAGE_SIZE } from '../constants/quanLyBatDongSan';

const NUMBER_ERROR_MESSAGE = 'Vui lòng nhập số không âm hợp lệ.';
const AREA_PATTERN = /^\d+([.,]\d+)?$/;
const PRICE_PATTERN = /^(\d+|\d{1,3}(\.\d{3})+)$/;
const CODE_FIELDS = { maBds: 'Mã bất động sản', maKh: 'Mã khách hàng' };
const SELECT_FIELDS = ['loaiBds', 'viTri', 'huong'];

function parseNumber(text, pattern, normalize) {
  const trimmed = text.trim();
  if (!trimmed) {
    return null;
  }
  if (!pattern.test(trimmed)) {
    return Number.NaN;
  }
  const number = Number(normalize(trimmed));
  return Number.isFinite(number) && number <= Number.MAX_SAFE_INTEGER ? number : Number.NaN;
}

const RANGES = [
  {
    from: 'dienTichTu',
    to: 'dienTichDen',
    parse: (text) => parseNumber(text, AREA_PATTERN, (value) => value.replace(',', '.')),
  },
  {
    from: 'giaTu',
    to: 'giaDen',
    parse: (text) => parseNumber(text, PRICE_PATTERN, (value) => value.replace(/\./g, '')),
  },
];

export function getRelatedFields(field) {
  const range = RANGES.find(({ from, to }) => field === from || field === to);
  return range ? [range.from, range.to] : [field];
}

export function validateQuanLyBdsFilter(filter) {
  const errors = {};
  Object.entries(CODE_FIELDS).forEach(([field, label]) => {
    errors[field] =
      filter[field].trim().length > QUAN_LY_BDS_MAX_CODE_LENGTH
        ? `${label} tối đa ${QUAN_LY_BDS_MAX_CODE_LENGTH} ký tự`
        : '';
  });
  RANGES.forEach(({ from, to, parse }) => {
    const min = parse(filter[from]);
    const max = parse(filter[to]);
    errors[from] = Number.isNaN(min) ? NUMBER_ERROR_MESSAGE : '';
    if (Number.isNaN(max)) {
      errors[to] = NUMBER_ERROR_MESSAGE;
    } else {
      errors[to] = min !== null && max !== null && min > max ? RANGE_ERROR_MESSAGE : '';
    }
  });
  return errors;
}

export function hasFilterError(errors) {
  return Object.values(errors).some(Boolean);
}

export function normalizeQuanLyBdsFilter(filter) {
  return Object.fromEntries(
    Object.entries(filter).map(([field, value]) => [
      field,
      Array.isArray(value) ? [...value] : value.trim(),
    ]),
  );
}

export function isQuanLyBdsFiltered(filter) {
  return Object.values(filter).some((value) => (Array.isArray(value) ? value.length : value));
}

export function buildQuanLyBdsParams(filter, page) {
  const params = { page, size: QUAN_LY_BDS_PAGE_SIZE };
  [...Object.keys(CODE_FIELDS), ...SELECT_FIELDS].forEach((field) => {
    if (filter[field]) {
      params[field] = filter[field];
    }
  });
  RANGES.forEach(({ from, to, parse }) => {
    [from, to].forEach((field) => {
      const number = parse(filter[field]);
      if (number !== null && !Number.isNaN(number)) {
        params[field] = String(number);
      }
    });
  });
  if (filter.tinhTrang.length > 0) {
    params.tinhTrang = filter.tinhTrang;
  }
  return params;
}

export function getServerFieldErrors(error) {
  if (error?.response?.status !== 400) {
    return {};
  }
  return Object.fromEntries(
    RANGES.flatMap(({ from, to }) => [from, to]).map((field) => [
      field,
      findFieldError(error, field),
    ]),
  );
}
