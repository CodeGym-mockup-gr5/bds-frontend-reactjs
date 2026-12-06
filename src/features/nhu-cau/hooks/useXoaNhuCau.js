import { useState } from 'react';
import useAuth from '../../../hooks/useAuth';
import { NHU_CAU_QUERY_KEY } from '../constants/nhuCauOptions';
import { useXoaNhuCauCuaToi } from './useNhuCauCuaToiMutations';
import useXuLyNhuCauFeedback from './useXuLyNhuCauFeedback';

const FEEDBACK_OPTIONS = { queryKeys: [NHU_CAU_QUERY_KEY], staleStatuses: [403, 404] };
const SUCCESS_MESSAGE = 'Xóa nhu cầu thành công';

export default function useXoaNhuCau() {
  const { showToast } = useAuth();
  const { notifyError } = useXuLyNhuCauFeedback(FEEDBACK_OPTIONS);
  const [target, setTarget] = useState(null);

  const mutation = useXoaNhuCauCuaToi({
    onSuccess: (response) => {
      setTarget(null);
      showToast(response?.message || SUCCESS_MESSAGE, 'success');
    },
    onError: (error) => notifyError(error, () => setTarget(null)),
  });

  const open = (nhuCau) => setTarget(nhuCau);

  const close = () => {
    if (!mutation.isPending) setTarget(null);
  };

  const confirm = () => {
    if (target?.id && !mutation.isPending) mutation.mutate(target.id);
  };

  return { target, isPending: mutation.isPending, open, close, confirm };
}
