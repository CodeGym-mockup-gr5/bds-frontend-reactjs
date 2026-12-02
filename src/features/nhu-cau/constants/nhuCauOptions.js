export const NHU_CAU_QUERY_KEY = 'nhuCauCuaToi';

export const NHU_CAU_PAGE_SIZE = 10;

export const LOAI_BDS_LABELS = {
  DAT: 'Đất',
  NHA_O: 'Nhà ở',
};

export const VI_TRI_LABELS = {
  TRUNG_TAM: 'Trung tâm',
  NGOAI_O: 'Ngoại ô',
};

const ALL_OPTION = { value: '', label: 'Tất cả' };

function toOptions(labels) {
  return [ALL_OPTION, ...Object.entries(labels).map(([value, label]) => ({ value, label }))];
}

export const LOAI_BDS_FILTER_OPTIONS = toOptions(LOAI_BDS_LABELS);

export const VI_TRI_FILTER_OPTIONS = toOptions(VI_TRI_LABELS);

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
