import { useState } from 'react';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';
import { MSG_LUU_THAT_BAI } from '../constants/bieuMauOptions';
import {
  EMPTY_BIEU_MAU_FORM,
  buildPayload,
  validateField,
  validateForm,
  validateTep,
} from '../utils/bieuMauValidation';

const FIELD_NAMES = Object.keys(EMPTY_BIEU_MAU_FORM);

function getServerFieldErrors(error) {
  return FIELD_NAMES.reduce((result, name) => {
    const message = findFieldError(error, name);
    return message ? { ...result, [name]: message } : result;
  }, {});
}

export default function useBieuMauForm({ initialValues, isEdit, mutation, toInput, onSuccess }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const options = { isEdit };

  const changeField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setGeneralError('');
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const selectTep = (file) => {
    const message = validateTep(file, false);
    if (!message) setValues((prev) => ({ ...prev, tep: file }));
    setErrors((prev) => ({ ...prev, tep: message }));
    setGeneralError('');
  };

  const clearTep = () => {
    setValues((prev) => ({ ...prev, tep: null }));
    setErrors((prev) => ({ ...prev, tep: '' }));
  };

  const blurField = (name) => {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values[name], options) }));
  };

  const submit = () => {
    const nextErrors = validateForm(values, options);
    setErrors(nextErrors);
    setGeneralError('');
    if (Object.keys(nextErrors).length > 0) return;

    mutation.mutate(toInput(buildPayload(values)), {
      onSuccess,
      onError: (error) => {
        const serverErrors = getServerFieldErrors(error);
        if (Object.keys(serverErrors).length > 0) {
          setErrors(serverErrors);
          return;
        }
        setGeneralError(getErrorMessage(error, MSG_LUU_THAT_BAI));
      },
    });
  };

  return {
    values,
    errors,
    generalError,
    changeField,
    selectTep,
    clearTep,
    blurField,
    submit,
  };
}
