import {
  HUONG_OPTIONS,
  LOAI_BDS_OPTIONS,
  VI_TRI_OPTIONS,
  getOptionLabel,
} from '../../bat-dong-san/constants/batDongSanOptions';

export const BAT_DONG_SAN_KHACH_HANG_QUERY_KEY = 'batDongSanKhachHang';

export const NHU_CAU_KHACH_HANG_QUERY_KEY = 'nhuCauKhachHang';

export const NHU_CAU_KHACH_HANG_SUMMARY_QUERY_KEY = 'nhuCauKhachHangSummary';

export const NHU_CAU_PHU_HOP_BDS_QUERY_KEY = 'nhuCauPhuHopBds';

export const GOI_Y_BDS_QUERY_KEY = 'goiYBatDongSan';

export const DEFAULT_PAGE_SIZE = 10;

export const PAGE_SIZE_OPTIONS = [10, 20, 50];

export const NHU_CAU_PHU_HOP_SORT_OPTIONS = [
  { value: 'diemPhuHop,desc', label: 'Điểm phù hợp cao nhất' },
  { value: 'id,desc', label: 'Nhu cầu mới nhất' },
  { value: 'dienTichMin,asc', label: 'Diện tích tăng dần' },
  { value: 'giaMin,asc', label: 'Ngân sách tăng dần' },
];

export const TIEU_CHI_LABELS = {
  GIA: 'Giá',
  DIEN_TICH: 'Diện tích',
  VI_TRI: 'Vị trí',
};

export const TINH_TRANG_FILTERS = [
  { value: '', label: 'Tất cả', countKey: 'tatCa' },
  { value: 'CO_SAN', label: 'Có sẵn', countKey: 'coSan' },
  { value: 'DA_BAN', label: 'Đã bán', countKey: 'daBan' },
];

export function formatLoaiBds(loaiBds) {
  return getOptionLabel(LOAI_BDS_OPTIONS, loaiBds) || loaiBds || '—';
}

export function formatViTriHuong(viTri, huong) {
  const viTriLabel = getOptionLabel(VI_TRI_OPTIONS, viTri);
  const huongLabel = getOptionLabel(HUONG_OPTIONS, huong);
  return [viTriLabel, huongLabel].filter(Boolean).join(' · ');
}
