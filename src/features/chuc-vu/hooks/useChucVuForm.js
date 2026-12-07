import { useState } from 'react';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';
import { MSG_LUU_THAT_BAI } from '../constants/chucVuOptions';
import validateTenChucVu from '../utils/chucVuValidation';

export default function useChucVuForm({ chucVu, mutation, onSuccess }) {
  const [ten, setTen] = useState(chucVu?.ten || '');
  const [error, setError] = useState('');
  const [generalError, setGeneralError] = useState('');

  const changeTen = (value) => {
    setTen(value);
    setGeneralError('');
    if (error) setError('');
  };

  const blurTen = () => setError(validateTenChucVu(ten));

  const submit = () => {
    const message = validateTenChucVu(ten);
    setError(message);
    setGeneralError('');
    if (message) return;

    const payload = { ten: ten.trim() };
    const input = chucVu ? { id: chucVu.id, payload } : payload;
    mutation.mutate(input, {
      onSuccess,
      onError: (err) => {
        const fieldMessage = findFieldError(err, 'ten');
        if (fieldMessage) {
          setError(fieldMessage);
          return;
        }
        setGeneralError(getErrorMessage(err, MSG_LUU_THAT_BAI));
      },
    });
  };

  return { ten, error, generalError, changeTen, blurTen, submit };
}
