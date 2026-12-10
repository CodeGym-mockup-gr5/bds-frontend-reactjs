import { formatGiaRutGon, formatVietnameseDecimal } from '../../../utils/format';

export const GIA_DANG_CAP_NHAT = 'Đang cập nhật giá';

export function formatKhoangGiaDuAn(giaMin, giaMax) {
  const minText = formatGiaRutGon(giaMin);
  const maxText = formatGiaRutGon(giaMax);

  if (minText && maxText) {
    if (giaMin === giaMax || minText === maxText) {
      return minText;
    }
    return `${minText} – ${maxText}`;
  }
  if (minText) {
    return `Từ ${minText}`;
  }
  if (maxText) {
    return `Đến ${maxText}`;
  }
  return GIA_DANG_CAP_NHAT;
}

export function formatDienTichCan(dienTichTu, dienTichDen) {
  const tuText = formatVietnameseDecimal(dienTichTu);
  const denText = formatVietnameseDecimal(dienTichDen);

  if (tuText && denText) {
    if (dienTichTu === dienTichDen || tuText === denText) {
      return `${tuText} m²`;
    }
    return `${tuText} – ${denText} m²`;
  }
  if (tuText) {
    return `Từ ${tuText} m²`;
  }
  if (denText) {
    return `Đến ${denText} m²`;
  }
  return '';
}
