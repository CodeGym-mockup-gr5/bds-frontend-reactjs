export const LOAI_HINH_DU_AN = {
  CHUNG_CU: 'CHUNG_CU',
  KHU_DO_THI: 'KHU_DO_THI',
  DAT_NEN: 'DAT_NEN',
  NHA_PHO: 'NHA_PHO',
  BIET_THU: 'BIET_THU',
};

export const LOAI_HINH_LABELS = {
  [LOAI_HINH_DU_AN.CHUNG_CU]: 'Chung cư',
  [LOAI_HINH_DU_AN.KHU_DO_THI]: 'Khu đô thị',
  [LOAI_HINH_DU_AN.DAT_NEN]: 'Đất nền',
  [LOAI_HINH_DU_AN.NHA_PHO]: 'Nhà phố',
  [LOAI_HINH_DU_AN.BIET_THU]: 'Biệt thự',
};

export const TINH_TRANG_DU_AN = {
  SAP_MO_BAN: 'SAP_MO_BAN',
  DANG_MO_BAN: 'DANG_MO_BAN',
  DA_BAN_GIAO: 'DA_BAN_GIAO',
};

export const TINH_TRANG_DU_AN_LABELS = {
  [TINH_TRANG_DU_AN.SAP_MO_BAN]: 'Sắp mở bán',
  [TINH_TRANG_DU_AN.DANG_MO_BAN]: 'Đang mở bán',
  [TINH_TRANG_DU_AN.DA_BAN_GIAO]: 'Đã bàn giao',
};

const ALL_OPTION = { value: '', label: 'Tất cả' };

function toOptions(labels) {
  return Object.entries(labels).map(([value, label]) => ({ value, label }));
}

export const LOAI_HINH_OPTIONS = toOptions(LOAI_HINH_LABELS);

export const LOAI_HINH_FILTER_OPTIONS = [ALL_OPTION, ...LOAI_HINH_OPTIONS];

export const TINH_TRANG_DU_AN_OPTIONS = toOptions(TINH_TRANG_DU_AN_LABELS);

export const TINH_TRANG_DU_AN_FILTER_OPTIONS = [ALL_OPTION, ...TINH_TRANG_DU_AN_OPTIONS];

export const DU_AN_PAGE_SIZE = 9;
export const DU_AN_SKELETON_COUNT = 6;
export const TU_KHOA_MAX_LENGTH = 100;

export function getOptionLabel(options, value) {
  return options.find((option) => option.value === value)?.label || '';
}
