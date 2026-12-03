import useAuth from '../../../hooks/useAuth';
import useYeuCauDangTin from '../../../hooks/useYeuCauDangTin';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';

const SUCCESS_MESSAGE = 'Đã gửi lại yêu cầu đăng tin bán, vui lòng chờ Admin duyệt';
const ERROR_MESSAGE = 'Không thể gửi lại yêu cầu đăng tin bán lúc này';

export default function useGuiLaiYeuCauDangTin({ onCccdError = null } = {}) {
  const { showToast } = useAuth();
  const mutation = useYeuCauDangTin();

  const guiLai = () => {
    if (mutation.isPending) return;
    mutation.mutate(undefined, {
      onSuccess: (response) => {
        showToast(response?.message || SUCCESS_MESSAGE, 'success');
      },
      onError: (error) => {
        const cccdError = findFieldError(error, 'soCccd');
        if (cccdError && onCccdError) {
          onCccdError(cccdError);
          return;
        }
        showToast(getErrorMessage(error, ERROR_MESSAGE), 'error');
      },
    });
  };

  return { guiLai, isPending: mutation.isPending };
}
