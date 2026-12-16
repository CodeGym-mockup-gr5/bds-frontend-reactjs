import { formatPercent } from '../../../utils/format';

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

export function getXuHuong(value) {
  if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
    return null;
  }
  const number = Number(value);
  const percent = formatPercent(Math.abs(number));
  if (number > 0) {
    return { tone: 'up', arrow: '▲', percent, text: `▲ ${percent}` };
  }
  if (number < 0) {
    return { tone: 'down', arrow: '▼', percent, text: `▼ ${percent}` };
  }
  return { tone: 'flat', arrow: '', percent, text: percent };
}

export function getKyTruocLabel(thang) {
  return thang === null ? 'năm trước' : 'tháng trước';
}
