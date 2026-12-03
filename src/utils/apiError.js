export function findFieldError(error, field) {
  const errors = error?.response?.data?.errors;
  if (!Array.isArray(errors)) return '';
  const match = errors.find((item) => item?.field === field);
  return match?.message || '';
}

export function getErrorMessage(error, fallback) {
  return error?.response?.data?.message || fallback;
}
