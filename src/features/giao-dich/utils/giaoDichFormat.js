import {
  HUONG_OPTIONS,
  LOAI_BDS_OPTIONS,
  VI_TRI_OPTIONS,
} from '../../bat-dong-san/constants/batDongSanOptions';
import { TINH_TRANG_OPTIONS as TINH_TRANG_BDS_OPTIONS } from '../../bat-dong-san/constants/batDongSanList';
import { EMPTY_VALUE } from '../constants/giaoDichOptions';

const PERCENT_FORMATTER = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });

function toFiniteNumber(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function labelOf(options, value) {
  if (!value) {
    return EMPTY_VALUE;
  }
  return options.find((option) => option.value === value)?.label || value;
}

export function formatTyLeHoaHong(value) {
  const number = toFiniteNumber(value);
  return number === null ? EMPTY_VALUE : `${PERCENT_FORMATTER.format(number)} %`;
}

export function formatMaVaTen(ma, ten) {
  const parts = [ma, ten].filter((part) => typeof part === 'string' && part.trim());
  return parts.length ? parts.join(' · ') : EMPTY_VALUE;
}

/** Q05: profit = amount × commission rate (the rate is a percentage). */
export function tinhLoiNhuan(soTien, tyLeHoaHong) {
  const tien = toFiniteNumber(soTien);
  const tyLe = toFiniteNumber(tyLeHoaHong);
  if (tien === null || tyLe === null) {
    return null;
  }
  return Math.round((tien * tyLe) / 100);
}

export const formatLoaiBds = (value) => labelOf(LOAI_BDS_OPTIONS, value);
export const formatViTri = (value) => labelOf(VI_TRI_OPTIONS, value);
export const formatHuong = (value) => labelOf(HUONG_OPTIONS, value);
export const formatTinhTrangBds = (value) => labelOf(TINH_TRANG_BDS_OPTIONS, value);
