import { useState } from 'react';
import {
  buildPayload,
  mapServerErrors,
  validateField,
  validateForm,
} from '../utils/duAnValidation';

export default function useDuAnForm({ initialValues, mutation, onSuccess, onError }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const setError = (name, message) => setErrors((prev) => ({ ...prev, [name]: message }));

  const changeField = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: typeof value === 'function' ? value(prev[name]) : value,
    }));
    if (errors[name]) setError(name, '');
  };

  const blurField = (name) => setError(name, validateField(name, values[name], values));

  const submit = () => {
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    mutation.mutate(buildPayload(values), {
      onSuccess,
      onError: (error) => {
        const response = error?.response?.data;
        const serverErrors = mapServerErrors(response?.errors);
        if (Object.keys(serverErrors).length > 0) {
          setErrors(serverErrors);
          return;
        }
        onError(response?.message || 'Không thể lưu dự án lúc này. Vui lòng thử lại.');
      },
    });
  };

  return { values, errors, changeField, blurField, setError, submit };
}
