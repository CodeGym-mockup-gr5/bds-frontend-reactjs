import { taoNhuCauChoKhachHang } from '../../../api/nhuCauApi';
import {
  NHU_CAU_NOI_BO_QUERY_KEY,
  NHU_CAU_THONG_KE_QUERY_KEY,
} from '../../nhu-cau/constants/nhuCauOptions';
import useNhuCauForm from '../../nhu-cau/hooks/useNhuCauForm';
import {
  NHU_CAU_KHACH_HANG_QUERY_KEY,
  NHU_CAU_KHACH_HANG_SUMMARY_QUERY_KEY,
  NHU_CAU_PHU_HOP_BDS_QUERY_KEY,
} from '../constants/batDongSanKhachHangConstants';

const QUERY_KEYS = [
  NHU_CAU_KHACH_HANG_QUERY_KEY,
  NHU_CAU_KHACH_HANG_SUMMARY_QUERY_KEY,
  NHU_CAU_PHU_HOP_BDS_QUERY_KEY,
  NHU_CAU_NOI_BO_QUERY_KEY,
  NHU_CAU_THONG_KE_QUERY_KEY,
];

export default function useThemNhuCauChoKhachHang(khachHangId) {
  return useNhuCauForm({
    createRequest: (payload) => taoNhuCauChoKhachHang(khachHangId, payload),
    resendRequest: null,
    queryKeys: QUERY_KEYS,
    successMessage: 'Thêm nhu cầu thành công',
    showErrorInModal: true,
  });
}
