import { MSG_BAT_BUOC, MSG_TEN_QUA_DAI, TEN_CHUC_VU_MAX_LENGTH } from '../constants/chucVuOptions';

export default function validateTenChucVu(value) {
  const ten = (value || '').trim();
  if (!ten) return MSG_BAT_BUOC;
  if (ten.length > TEN_CHUC_VU_MAX_LENGTH) return MSG_TEN_QUA_DAI;
  return '';
}
