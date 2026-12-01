import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { tuChoiNhuCau } from '../../../api/nhuCauApi';
import { validateLyDoTuChoi, getLyDoServerError } from '../utils/lyDoTuChoiValidation';
import useXuLyNhuCauFeedback from './useXuLyNhuCauFeedback';

const SUCCESS_MESSAGE = 'Từ chối nhu cầu thành công.';

export default function useTuChoiNhuCau() {
  const [target, setTarget] = useState(null);
  const [lyDo, setLyDo] = useState('');
  const [error, setError] = useState('');
  const { notifySuccess, notifyError } = useXuLyNhuCauFeedback();

  const reset = () => {
    setTarget(null);
    setLyDo('');
    setError('');
  };

  const mutation = useMutation({
    mutationFn: ({ id, value }) => tuChoiNhuCau(id, value),
    onSuccess: (response) => {
      reset();
      notifySuccess(response, SUCCESS_MESSAGE);
    },
    onError: (requestError) => {
      const fieldError = getLyDoServerError(requestError);
      if (fieldError) {
        setError(fieldError);
        return;
      }
      notifyError(requestError, reset);
    },
  });

  const open = (nhuCau) => {
    setTarget(nhuCau);
    setLyDo('');
    setError('');
  };

  const close = () => {
    if (!mutation.isPending) reset();
  };

  const change = (value) => {
    setLyDo(value);
    if (error) setError('');
  };

  const blur = () => setError(validateLyDoTuChoi(lyDo));

  const submit = () => {
    if (!target?.id || mutation.isPending) return;
    const message = validateLyDoTuChoi(lyDo);
    setError(message);
    if (!message) mutation.mutate({ id: target.id, value: lyDo.trim() });
  };

  return {
    target,
    lyDo,
    error,
    isPending: mutation.isPending,
    open,
    close,
    change,
    blur,
    submit,
  };
}
