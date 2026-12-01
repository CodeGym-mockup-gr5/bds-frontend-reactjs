import { formatDate, formatNumber, groupThousands } from '../../../utils/format';
import { VND_PER_MILLION } from '../constants/thongKeOptions';

const MAX_MILLION_FRACTION_DIGITS = 2;

function toValidNumber(value) {
  if (value === null || value === undefined || value === '' || typeof value === 'boolean') {
    return null;
  }
  const num = typeof value === 'number' ? value : Number(String(value).trim());
  return Number.isFinite(num) ? num : null;
}

function trimTrailingZeros(text) {
  let end = text.length;
  while (end > 0 && text[end - 1] === '0') {
    end -= 1;
  }
  return text.slice(0, end);
}

function formatVietnameseDecimal(number, maxFractionDigits) {
  const [integerPart, fractionPart = ''] = Math.abs(number).toFixed(maxFractionDigits).split('.');
  const trimmedFraction = trimTrailingZeros(fractionPart);
  const isZero = !Number(integerPart) && !trimmedFraction;
  const sign = number < 0 && !isZero ? '-' : '';
  const groupedInteger = groupThousands(integerPart);
  return trimmedFraction
    ? `${sign}${groupedInteger},${trimmedFraction}`
    : `${sign}${groupedInteger}`;
}

export function getCurrentVietnamPeriod() {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: 'numeric',
    }).formatToParts(new Date());
    const namPart = parts.find((part) => part.type === 'year');
    const thangPart = parts.find((part) => part.type === 'month');
    const nam = Number(namPart?.value);
    const thang = Number(thangPart?.value);
    if (Number.isInteger(nam) && Number.isInteger(thang) && thang >= 1 && thang <= 12) {
      return { nam, thang };
    }
  } catch {
    // Fallback to local clock if Intl timezone parts are unavailable.
  }
  const now = new Date();
  return { nam: now.getFullYear(), thang: now.getMonth() + 1 };
}

export function formatMillionVnd(vndValue) {
  const num = toValidNumber(vndValue);
  if (num === null) {
    return '0';
  }
  const millions = num / VND_PER_MILLION;
  return formatVietnameseDecimal(millions, MAX_MILLION_FRACTION_DIGITS);
}

export function formatPercent(rateValue) {
  const num = toValidNumber(rateValue);
  if (num === null) {
    return '—';
  }
  return `${formatVietnameseDecimal(num, MAX_MILLION_FRACTION_DIGITS)}%`;
}

export function formatTransactionCount(count) {
  const num = toValidNumber(count);
  return num === null ? '0' : formatNumber(num);
}

export function formatTransactionDate(dateValue) {
  return formatDate(dateValue) || '—';
}

export function getPeriodLabel(nam, thang) {
  if (thang) {
    return `tháng ${thang}/${nam}`;
  }
  return `năm ${nam}`;
}

export function getTableRangeText(page, size, itemCount, totalElements) {
  if (totalElements <= 0 || itemCount <= 0) {
    return 'Hiển thị 0 / 0 giao dịch';
  }
  const start = page * size + 1;
  const end = Math.min(start + itemCount - 1, totalElements);
  return `Hiển thị ${start}–${end} / ${totalElements} giao dịch`;
}

export function getChartScaleMax(counts) {
  const maxCount = counts.reduce((max, value) => Math.max(max, value), 0);
  if (maxCount <= 4) {
    return 4;
  }
  const step = Math.ceil(maxCount / 4);
  return step * 4;
}

export function getChartYAxisTicks(scaleMax) {
  const step = scaleMax / 4;
  return [scaleMax, step * 3, step * 2, step, 0];
}
