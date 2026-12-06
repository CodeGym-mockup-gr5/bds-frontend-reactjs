import { useRef, useState } from 'react';
import useAuth from '../../../hooks/useAuth';
import { NHU_CAU_QUERY_KEY } from '../constants/nhuCauOptions';
import {
  INITIAL_VALUES,
  RANGE_PAIRS,
  buildPayload,
  findMatchingPreset,
  hasFormChanges,
  mapServerErrors,
  toFormValues,
  validateField,
  validateValues,
} from '../utils/nhuCauFormValidation';
import { useGuiLaiNhuCauCuaToi, useTaoNhuCauCuaToi } from './useNhuCauCuaToiMutations';
import useXuLyNhuCauFeedback from './useXuLyNhuCauFeedback';

const FEEDBACK_OPTIONS = { queryKeys: [NHU_CAU_QUERY_KEY], staleStatuses: [403, 404, 409] };
const CREATE_SUCCESS = 'Thêm nhu cầu thành công';
const RESEND_SUCCESS = 'Gửi lại nhu cầu thành công';

export default function useNhuCauForm() {
  const { showToast } = useAuth();
  const { notifyError } = useXuLyNhuCauFeedback(FEEDBACK_OPTIONS);
  const [isOpen, setIsOpen] = useState(false);
  const [target, setTarget] = useState(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [initialValues, setInitialValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const serverErrorFieldsRef = useRef(new Set());
  const formRef = useRef(null);

  const fill = (nextTarget, nextValues, nextOpen) => {
    setTarget(nextTarget);
    setValues(nextValues);
    setInitialValues(nextValues);
    setErrors({});
    serverErrorFieldsRef.current = new Set();
    setIsOpen(nextOpen);
  };

  const reset = () => fill(null, INITIAL_VALUES, false);

  const focusFirstInvalid = () => {
    requestAnimationFrame(() => {
      formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
    });
  };

  const handleSuccess = (fallback) => (response) => {
    reset();
    showToast(response?.message || fallback, 'success');
  };

  const handleError = (error) => {
    const response = error?.response;
    if (response?.status === 400) {
      const { fieldErrors, unmatched } = mapServerErrors(response.data?.errors);
      const fields = Object.keys(fieldErrors);
      if (fields.length > 0) {
        serverErrorFieldsRef.current = new Set(fields);
        setErrors(fieldErrors);
        focusFirstInvalid();
      }
      if (unmatched.length > 0) showToast(unmatched.join('. '), 'error');
      if (fields.length > 0 || unmatched.length > 0) return;
    }
    notifyError(error, reset);
  };

  const taoMutation = useTaoNhuCauCuaToi({
    onSuccess: handleSuccess(CREATE_SUCCESS),
    onError: handleError,
  });
  const guiLaiMutation = useGuiLaiNhuCauCuaToi({
    onSuccess: handleSuccess(RESEND_SUCCESS),
    onError: handleError,
  });
  const isPending = taoMutation.isPending || guiLaiMutation.isPending;
  const isDirty = target ? hasFormChanges(values, initialValues) : true;

  const openCreate = () => fill(null, INITIAL_VALUES, true);

  const openResend = (nhuCau) => fill(nhuCau, toFormValues(nhuCau), true);

  const close = () => {
    if (!isPending) reset();
  };

  const applyValues = (patch, forceValidate = false) => {
    const nextValues = { ...values, ...patch };
    const names = Object.keys(patch);
    const serverFields = serverErrorFieldsRef.current;
    names.forEach((name) => serverFields.delete(name));
    const targets = new Set(names);
    names.forEach((name) => RANGE_PAIRS[name] && targets.add(RANGE_PAIRS[name]));

    const nextErrors = { ...errors };
    targets.forEach((field) => {
      const shouldValidate = forceValidate ? names.includes(field) || errors[field] : errors[field];
      if (shouldValidate && !serverFields.has(field)) {
        nextErrors[field] = validateField(field, nextValues);
      }
    });
    setValues(nextValues);
    setErrors(nextErrors);
  };

  const change = (name, value) => applyValues({ [name]: value });

  const selectPreset = (preset) =>
    applyValues({ giaMin: String(preset.min), giaMax: String(preset.max) }, true);

  const blur = (name) => {
    const serverFields = serverErrorFieldsRef.current;
    const nextErrors = { ...errors };
    const message = validateField(name, values);
    if (message || !serverFields.has(name)) nextErrors[name] = message;
    const pair = RANGE_PAIRS[name];
    if (pair && values[pair] && !serverFields.has(pair)) {
      nextErrors[pair] = validateField(pair, values);
    }
    setErrors(nextErrors);
  };

  const submit = () => {
    if (isPending || !isDirty) return;
    const nextErrors = validateValues(values);
    serverErrorFieldsRef.current = new Set();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid();
      return;
    }
    const payload = buildPayload(values);
    if (target) {
      guiLaiMutation.mutate({ id: target.id, payload });
    } else {
      taoMutation.mutate(payload);
    }
  };

  return {
    isOpen,
    target,
    values,
    errors,
    isPending,
    isDirty,
    formRef,
    presetKey: findMatchingPreset(values),
    openCreate,
    openResend,
    close,
    change,
    blur,
    selectPreset,
    submit,
  };
}
