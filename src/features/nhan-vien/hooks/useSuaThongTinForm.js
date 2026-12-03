import { useRef, useState } from 'react';
import {
  buildProfileFormValues,
  canEditKhachHangDinhDanh,
  getEditableFields,
  validateAllProfileFields,
  validateProfileField,
} from '../utils/profileValidation';

function buildKhachHangPayload(values, profile, canEditDinhDanh) {
  const source = canEditDinhDanh ? values : profile;
  const soCccd = String(source?.soCccd || '').trim();
  return {
    hoTen: values.hoTen.trim(),
    ngaySinh: values.ngaySinh || null,
    gioiTinh: values.gioiTinh || null,
    diaChi: values.diaChi.trim() || null,
    soDienThoai: String(source?.soDienThoai || '').trim(),
    email: String(source?.email || '').trim() || null,
    soCccd: soCccd || null,
  };
}

function hasUnsavedChanges(values, initialValues) {
  return Object.keys(initialValues).some(
    (key) => String(values[key] ?? '').trim() !== String(initialValues[key] ?? '').trim(),
  );
}

function buildNhanVienPayload(values) {
  return {
    hoTen: values.hoTen.trim(),
    ngaySinh: values.ngaySinh,
    gioiTinh: values.gioiTinh,
    diaChi: values.diaChi.trim(),
  };
}

export default function useSuaThongTinForm({
  profile,
  isKhachHang = false,
  onSubmitProfile,
  onShowToast,
}) {
  const canEditDinhDanh = canEditKhachHangDinhDanh(profile, isKhachHang);
  const isKhBan = Boolean(isKhachHang && profile?.laKhBan);
  const fieldRefs = useRef({});
  const [values, setValues] = useState(() => buildProfileFormValues(profile, { isKhachHang }));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const registerFieldRef = (name) => (element) => {
    fieldRefs.current[name] = element;
  };

  const showFieldError = (name, message) => {
    setErrors((prev) => ({ ...prev, [name]: message }));
    const element = fieldRefs.current[name];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.focus({ preventScroll: true });
    }
  };

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setServerError('');
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleBlur = (name, value) => {
    const message = validateProfileField(name, value, { isKhachHang, isKhBan });
    setErrors((prev) => {
      if (!message) {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      }
      return { ...prev, [name]: message };
    });
  };

  const handleReset = () => {
    setValues(buildProfileFormValues(profile, { isKhachHang }));
    setErrors({});
    setServerError('');
  };

  const handleServerError = (error) => {
    const responseData = error?.response?.data;
    const backendErrors = responseData?.errors;
    const editableFields = getEditableFields(isKhachHang, canEditDinhDanh);

    if (Array.isArray(backendErrors) && backendErrors.length > 0) {
      const mappedErrors = {};
      const unmatched = [];
      backendErrors.forEach((item) => {
        if (item?.field && editableFields.includes(item.field)) {
          mappedErrors[item.field] = item.message;
        } else if (item?.message) {
          unmatched.push(item.message);
        }
      });
      if (Object.keys(mappedErrors).length > 0) {
        setErrors(mappedErrors);
      }
      if (unmatched.length > 0) {
        setServerError(unmatched.join('. '));
      }
      return;
    }

    setServerError(responseData?.message || 'Không thể cập nhật thông tin cá nhân lúc này');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateAllProfileFields(values, {
      isKhachHang,
      canEditDinhDanh,
      isKhBan,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setServerError('');
      return;
    }

    setErrors({});
    setServerError('');

    const payload = isKhachHang
      ? buildKhachHangPayload(values, profile, canEditDinhDanh)
      : buildNhanVienPayload(values);

    try {
      const responseData = await onSubmitProfile(payload);
      if (onShowToast) {
        onShowToast(responseData?.message || 'Cập nhật thông tin cá nhân thành công', 'success');
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const errorCount = Object.keys(errors).length;
  const isDirty = hasUnsavedChanges(values, buildProfileFormValues(profile, { isKhachHang }));

  return {
    values,
    errors,
    errorCount,
    serverError,
    canEditDinhDanh,
    isKhBan,
    isDirty,
    registerFieldRef,
    showFieldError,
    handleChange,
    handleBlur,
    handleReset,
    handleSubmit,
  };
}
