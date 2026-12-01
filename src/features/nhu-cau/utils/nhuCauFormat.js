import { formatArea, formatCurrency, formatGiaRutGon } from '../../../utils/format';
import {
  EMPTY_TEXT,
  LOAI_BDS_LABELS,
  NO_PRICE_TEXT,
  VI_TRI_LABELS,
} from '../constants/nhuCauOptions';

function toLabel(labels, value) {
  if (!value) return EMPTY_TEXT;
  return labels[value] || value;
}

export function formatLoaiBds(value) {
  return toLabel(LOAI_BDS_LABELS, value);
}

export function formatViTri(value) {
  return toLabel(VI_TRI_LABELS, value);
}

export function formatDienTichRange(min, max) {
  const minText = formatArea(min);
  const maxText = formatArea(max);
  if (!minText && !maxText) return EMPTY_TEXT;
  if (!minText || !maxText) return minText || maxText;
  if (Number(min) === Number(max)) return minText;
  return `${minText.replace(/m²$/, '').trimEnd()} – ${maxText}`;
}

export function formatGhiChu(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  return text || EMPTY_TEXT;
}

const PRICE_UNIT_PATTERN = / (tỷ|triệu|đ)$/;

function splitPriceUnit(text) {
  const match = PRICE_UNIT_PATTERN.exec(text);
  return match ? { value: text.slice(0, match.index), unit: match[1] } : { value: text, unit: '' };
}

export function formatKhoangGia(min, max) {
  const minText = formatGiaRutGon(min);
  const maxText = formatGiaRutGon(max);
  if (!minText && !maxText) return NO_PRICE_TEXT;
  if (!maxText) return `Từ ${minText}`;
  if (!minText) return `Đến ${maxText}`;
  if (Number(min) === Number(max) || minText === maxText) return minText;
  const minPart = splitPriceUnit(minText);
  const maxPart = splitPriceUnit(maxText);
  if (minPart.unit && minPart.unit === maxPart.unit) {
    return `${minPart.value}–${maxText}`;
  }
  return `${minText} – ${maxText}`;
}

export function formatKhoangGiaDayDu(min, max) {
  const minText = formatCurrency(min);
  const maxText = formatCurrency(max);
  if (!minText && !maxText) return undefined;
  if (!maxText) return `Từ ${minText}`;
  if (!minText) return `Đến ${maxText}`;
  if (minText === maxText) return minText;
  return `${minText} – ${maxText}`;
}
