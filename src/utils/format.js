const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const PHONE_PATTERN = /^(\d{4})(\d{3})(\d{3})$/;
const MAX_AREA_FRACTION_DIGITS = 2;
const MAX_SHORT_PRICE_FRACTION_DIGITS = 2;
const ONE_BILLION = 1000000000;
const ONE_MILLION = 1000000;

function isEmpty(value) {
  return value === null || value === undefined || (typeof value === 'string' && !value.trim());
}

function toNumber(value) {
  if (isEmpty(value) || typeof value === 'boolean') {
    return null;
  }
  const number = typeof value === 'number' ? value : Number(String(value).trim());
  return Number.isFinite(number) ? number : null;
}

function isDigitString(text) {
  for (let index = 0; index < text.length; index += 1) {
    if (text[index] < '0' || text[index] > '9') {
      return false;
    }
  }
  return true;
}

function trimTrailingZeros(text) {
  let end = text.length;
  while (end > 0 && text[end - 1] === '0') {
    end -= 1;
  }
  return text.slice(0, end);
}

export function groupThousands(digits) {
  if (!isDigitString(digits)) {
    return digits;
  }
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) {
    groups.unshift(digits.slice(Math.max(0, end - 3), end));
  }
  return groups.join('.');
}

function formatInteger(number) {
  const rounded = Math.round(number);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}${groupThousands(String(Math.abs(rounded)))}`;
}

function formatDecimal(number, maxFractionDigits) {
  const [integerPart, fractionPart = ''] = Math.abs(number).toFixed(maxFractionDigits).split('.');
  const trimmedFraction = trimTrailingZeros(fractionPart);
  const isZero = !Number(integerPart) && !trimmedFraction;
  const sign = number < 0 && !isZero ? '-' : '';
  const grouped = groupThousands(integerPart);
  return trimmedFraction ? `${sign}${grouped},${trimmedFraction}` : `${sign}${grouped}`;
}

function pad(number) {
  return String(number).padStart(2, '0');
}

function toDate(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (typeof value !== 'string' || !value.trim()) {
    return null;
  }
  const text = value.trim();
  const match = ISO_DATE_PATTERN.exec(text);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(year, month - 1, day);
    const isValid =
      date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
    return isValid ? date : null;
  }
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatCurrency(value) {
  const number = toNumber(value);
  return number === null ? '' : `${formatInteger(number)} đ`;
}

export function formatGiaRutGon(value) {
  if (value === null || value === undefined) {
    return null;
  }
  const number = toNumber(value);
  if (number === null) {
    return null;
  }
  const absolute = Math.abs(number);
  const roundedMillions = Math.round(absolute / 10000) / 100;
  if (absolute >= ONE_BILLION || roundedMillions >= 1000) {
    return `${formatDecimal(number / ONE_BILLION, MAX_SHORT_PRICE_FRACTION_DIGITS)} tỷ`;
  }
  if (absolute >= ONE_MILLION) {
    return `${formatDecimal(number / ONE_MILLION, MAX_SHORT_PRICE_FRACTION_DIGITS)} triệu`;
  }
  return formatCurrency(number);
}

export function formatNumber(value) {
  const number = toNumber(value);
  return number === null ? '' : formatInteger(number);
}

export function formatPricePerM2(value) {
  const number = toNumber(value);
  return number === null ? '' : `${formatInteger(number)} đ/m²`;
}

export function formatArea(value) {
  const number = toNumber(value);
  return number === null ? '' : `${formatDecimal(number, MAX_AREA_FRACTION_DIGITS)} m²`;
}

export function formatDate(value) {
  const date = toDate(value);
  if (!date) {
    return '';
  }
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

export function formatDateTime(value) {
  const date = toDate(value);
  if (!date) {
    return '';
  }
  return `${pad(date.getHours())}:${pad(date.getMinutes())} ${formatDate(date)}`;
}

export function formatDateTimeSeconds(value) {
  const date = toDate(value);
  if (!date) {
    return '';
  }
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  return `${time} ${formatDate(date)}`;
}

export function formatPhone(value) {
  if (isEmpty(value)) {
    return '';
  }
  const text = String(value);
  const match = PHONE_PATTERN.exec(text);
  return match ? `${match[1]} ${match[2]} ${match[3]}` : text;
}

export function formatVietnameseDecimal(value, maxFractionDigits = MAX_AREA_FRACTION_DIGITS) {
  const number = toNumber(value);
  return number === null ? '' : formatDecimal(number, maxFractionDigits);
}

export function formatMillionVnd(value) {
  const number = toNumber(value);
  if (number === null) {
    return '—';
  }
  return formatDecimal(number / ONE_MILLION, MAX_AREA_FRACTION_DIGITS);
}

export function formatPercent(value) {
  const number = toNumber(value);
  if (number === null) {
    return '—';
  }
  return `${formatDecimal(number, MAX_AREA_FRACTION_DIGITS)}%`;
}
