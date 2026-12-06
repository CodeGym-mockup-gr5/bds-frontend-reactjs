import { useQueryClient } from '@tanstack/react-query';
import useAuth from '../../../hooks/useAuth';
import { NHU_CAU_NOI_BO_QUERY_KEY, NHU_CAU_THONG_KE_QUERY_KEY } from '../constants/nhuCauOptions';

const DEFAULT_ERROR = 'Đã có lỗi xảy ra, vui lòng thử lại.';
const DEFAULT_QUERY_KEYS = [NHU_CAU_NOI_BO_QUERY_KEY, NHU_CAU_THONG_KE_QUERY_KEY];
const DEFAULT_STALE_STATUSES = [404, 409];

export default function useXuLyNhuCauFeedback({
  queryKeys = DEFAULT_QUERY_KEYS,
  staleStatuses = DEFAULT_STALE_STATUSES,
} = {}) {
  const queryClient = useQueryClient();
  const { showToast } = useAuth();

  const refresh = () =>
    Promise.all(
      queryKeys.map((queryKey) => queryClient.invalidateQueries({ queryKey: [queryKey] })),
    );

  const notifySuccess = (response, fallback) => {
    showToast(response?.message || fallback, 'success');
    refresh();
  };

  const notifyError = (error, onStale) => {
    const status = error?.response?.status;
    showToast(error?.response?.data?.message || DEFAULT_ERROR, 'error');
    if (staleStatuses.includes(status)) {
      onStale();
      refresh();
    }
  };

  return { notifySuccess, notifyError };
}
