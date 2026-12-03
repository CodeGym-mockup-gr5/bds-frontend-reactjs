import { EMPTY_VALUE } from '../constants/giaoDichOptions';

const PERCENT_FORMATTER = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });

export function formatTyLeHoaHong(value) {
  const number = Number(value);
  if (value === null || value === undefined || value === '' || !Number.isFinite(number)) {
    return EMPTY_VALUE;
  }
  return `${PERCENT_FORMATTER.format(number)} %`;
}

export function formatMaVaTen(ma, ten) {
  const parts = [ma, ten].filter((part) => typeof part === 'string' && part.trim());
  return parts.length ? parts.join(' · ') : EMPTY_VALUE;
}
