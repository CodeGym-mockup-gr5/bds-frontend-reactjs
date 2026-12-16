import { getSoSanhNam, getThongKeNhanVien } from '../../../api/thongKeApi';
import { THONG_KE_QUERY_KEY } from '../constants/thongKeOptions';

export function soSanhNamQuery(userKey, namA, namB) {
  return {
    queryKey: [THONG_KE_QUERY_KEY, 'so-sanh-nam', userKey, namA, namB],
    queryFn: () => getSoSanhNam({ namA, namB }).then((response) => response?.data ?? null),
  };
}

export function nhanVienQuery(userKey, nam, thang) {
  const params = thang === null ? { nam } : { nam, thang };
  return {
    queryKey: [THONG_KE_QUERY_KEY, 'nhan-vien', userKey, nam, thang],
    queryFn: () => getThongKeNhanVien(params).then((response) => response?.data ?? null),
  };
}
