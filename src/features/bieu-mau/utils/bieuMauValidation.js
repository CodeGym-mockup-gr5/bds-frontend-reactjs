import {
  MSG_NOI_DUNG_QUA_DAI,
  MSG_TEN_QUA_DAI,
  MSG_THIEU_THONG_TIN,
  NOI_DUNG_MAX_LENGTH,
  TEN_BIEU_MAU_MAX_LENGTH,
  TEP_EXTENSIONS,
  TEP_MAX_SIZE,
} from '../constants/bieuMauOptions';

export const EMPTY_BIEU_MAU_FORM = { tenBieuMau: '', noiDung: '', tep: null };

export function toFormValues(bieuMau) {
  return {
    tenBieuMau: bieuMau?.tenBieuMau ?? '',
    noiDung: bieuMau?.noiDung ?? '',
    tep: null,
  };
}

export function getFileExtension(fileName) {
  const text = String(fileName ?? '');
  const dotIndex = text.lastIndexOf('.');
  return dotIndex < 0 ? '' : text.slice(dotIndex + 1).toLowerCase();
}

export function validateTep(tep, isRequired) {
  if (!tep) return isRequired ? MSG_THIEU_THONG_TIN : '';
  if (!TEP_EXTENSIONS.includes(getFileExtension(tep.name))) {
    return `Tệp ${tep.name} không đúng định dạng (PDF, DOC, DOCX, XLS, XLSX)`;
  }
  if (tep.size > TEP_MAX_SIZE) return `Tệp ${tep.name} không được vượt quá 10 MB`;
  return '';
}

export function validateField(name, value, { isEdit = false } = {}) {
  if (name === 'tenBieuMau') {
    const text = String(value ?? '').trim();
    if (!text) return MSG_THIEU_THONG_TIN;
    if (text.length > TEN_BIEU_MAU_MAX_LENGTH) return MSG_TEN_QUA_DAI;
    return '';
  }
  if (name === 'noiDung') {
    return String(value ?? '').length > NOI_DUNG_MAX_LENGTH ? MSG_NOI_DUNG_QUA_DAI : '';
  }
  if (name === 'tep') return validateTep(value, !isEdit);
  return '';
}

export function validateForm(values, options) {
  return Object.keys(EMPTY_BIEU_MAU_FORM).reduce((errors, name) => {
    const message = validateField(name, values[name], options);
    return message ? { ...errors, [name]: message } : errors;
  }, {});
}

export function buildPayload(values) {
  return {
    tenBieuMau: values.tenBieuMau.trim(),
    noiDung: values.noiDung.trim(),
    tep: values.tep,
  };
}
