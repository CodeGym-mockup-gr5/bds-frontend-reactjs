import { useQuery } from '@tanstack/react-query';
import { getGiaoDichById } from '../../../api/giaoDichApi';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import { CHI_TIET_GIAO_DICH_QUERY_KEY } from '../constants/giaoDichOptions';

const ID_PATTERN = /^[1-9]\d*$/;
const MSG_LOI_MAC_DINH = 'Đã có lỗi kết nối hoặc máy chủ. Vui lòng thử lại.';

export default function useChiTietGiaoDich(id) {
  const { user } = useAuth();
  const isValidId = ID_PATTERN.test(String(id ?? ''));

  const query = useQuery({
    queryKey: [CHI_TIET_GIAO_DICH_QUERY_KEY, user?.id, id],
    queryFn: () => getGiaoDichById(id),
    enabled: Boolean(user?.id) && isValidId,
    // A missing or forbidden transaction will not appear by retrying.
    retry: (failureCount, error) => {
      const status = error?.response?.status;
      return status !== 404 && status !== 403 && failureCount < 2;
    },
  });

  const status = query.error?.response?.status;

  return {
    giaoDich: query.data?.data ?? null,
    isPending: isValidId && query.isPending,
    isNotFound: !isValidId || status === 404,
    isError: query.isError && status !== 404,
    errorMessage: getErrorMessage(query.error, MSG_LOI_MAC_DINH),
    refetch: query.refetch,
  };
}
