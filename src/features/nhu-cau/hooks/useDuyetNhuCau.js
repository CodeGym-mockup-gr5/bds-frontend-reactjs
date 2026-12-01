import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { duyetNhuCau } from '../../../api/nhuCauApi';
import useXuLyNhuCauFeedback from './useXuLyNhuCauFeedback';

const SUCCESS_MESSAGE = 'Duyệt nhu cầu thành công.';

export default function useDuyetNhuCau() {
  const [target, setTarget] = useState(null);
  const { notifySuccess, notifyError } = useXuLyNhuCauFeedback();

  const mutation = useMutation({
    mutationFn: (id) => duyetNhuCau(id),
    onSuccess: (response) => {
      setTarget(null);
      notifySuccess(response, SUCCESS_MESSAGE);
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
