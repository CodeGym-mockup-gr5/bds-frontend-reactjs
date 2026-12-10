export const NHU_CAU_QUERY_KEY = 'nhuCauCuaToi';

export const NHU_CAU_PAGE_SIZE = 10;

export const LOAI_BDS_LABELS = {
  DAT: 'Đất',
  NHA_O: 'Nhà ở',
  CAN_HO: 'Căn hộ',
};

export const VI_TRI_LABELS = {
  TRUNG_TAM: 'Trung tâm',
  NGOAI_O: 'Ngoại ô',
};

const ALL_OPTION = { value: '', label: 'Tất cả' };

function toOptions(labels) {
  return Object.entries(labels).map(([value, label]) => ({ value, label }));
}

export const LOAI_BDS_OPTIONS = toOptions(LOAI_BDS_LABELS);

export const VI_TRI_OPTIONS = toOptions(VI_TRI_LABELS);

export const LOAI_BDS_FILTER_OPTIONS = [ALL_OPTION, ...LOAI_BDS_OPTIONS];

export const VI_TRI_FILTER_OPTIONS = [ALL_OPTION, ...VI_TRI_OPTIONS];

export const EMPTY_TEXT = 'Không có';

export const NHU_CAU_NOI_BO_QUERY_KEY = 'danhSachNhuCauNoiBo';

export const NHU_CAU_THONG_KE_QUERY_KEY = 'thongKeTrangThaiNhuCau';

export const TRANG_THAI_NHU_CAU = {
  CHO_DUYET: 'CHO_DUYET',
  DA_DUYET: 'DA_DUYET',
  TU_CHOI: 'TU_CHOI',
};

export const TRANG_THAI_NHU_CAU_LABELS = {
  CHO_DUYET: 'Chờ duyệt',
  DA_DUYET: 'Đã duyệt',
  TU_CHOI: 'Từ chối',
};

export const TRANG_THAI_CHIPS = [
  { value: '', label: 'Tất cả', countKey: 'tatCa' },
  { value: TRANG_THAI_NHU_CAU.CHO_DUYET, label: 'Chờ duyệt', countKey: 'choDuyet' },
  { value: TRANG_THAI_NHU_CAU.DA_DUYET, label: 'Đã duyệt', countKey: 'daDuyet' },
  { value: TRANG_THAI_NHU_CAU.TU_CHOI, label: 'Từ chối', countKey: 'tuChoi' },
];

export const LY_DO_TU_CHOI_MAX_LENGTH = 255;

export const NO_PRICE_TEXT = 'Chưa có';

export const NHU_CAU_GHI_CHU_MAX_LENGTH = 50;

export const NHU_CAU_GIA_MAX_DIGITS = 15;

export const KHOANG_GIA_PRESETS = [
  { key: 'duoi-1-ty', label: 'Dưới 1 tỷ', min: 100000000, max: 1000000000 },
  { key: '1-2-ty', label: '1–2 tỷ', min: 1000000000, max: 2000000000 },
  { key: '2-3-ty', label: '2–3 tỷ', min: 2000000000, max: 3000000000 },
  { key: '3-5-ty', label: '3–5 tỷ', min: 3000000000, max: 5000000000 },
  { key: '5-10-ty', label: '5–10 tỷ', min: 5000000000, max: 10000000000 },
  { key: 'tren-10-ty', label: 'Trên 10 tỷ', min: 10000000000, max: 30000000000 },
];
