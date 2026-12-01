import { LY_DO_TU_CHOI_MAX_LENGTH } from '../constants/nhuCauOptions';

const LY_DO_FIELD = 'lyDo';

export function validateLyDoTuChoi(value) {
  const text = String(value ?? '').trim();
  if (!text) return 'Vui lòng nhập lý do từ chối';
  if (text.length > LY_DO_TU_CHOI_MAX_LENGTH) {
    return `Lý do từ chối tối đa ${LY_DO_TU_CHOI_MAX_LENGTH} ký tự`;
  }
  return '';
}

export function getLyDoServerError(error) {
  if (error?.response?.status !== 400) return '';
  const errors = error.response.data?.errors;
  if (Array.isArray(errors)) {
    const match = errors.find((item) => item?.field === LY_DO_FIELD && item?.message);
    return match ? match.message : '';
  }
  return typeof errors?.[LY_DO_FIELD] === 'string' ? errors[LY_DO_FIELD] : '';
}
