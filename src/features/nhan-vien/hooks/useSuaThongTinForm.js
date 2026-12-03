import { useState } from 'react';
import {
  buildProfileFormValues,
  canEditKhachHangHoTen,
  canEditKhachHangIdentity,
  getEditableFields,
  validateAllProfileFields,
  validateProfileField,
} from '../utils/profileValidation';

function hasChangedAnyResubmitField(values, profile) {
  const hoTenChanged = values.hoTen.trim() !== String(profile?.hoTen || '').trim();
  const phoneChanged = values.soDienThoai.trim() !== String(profile?.soDienThoai || '').trim();
  const emailChanged =
    values.email.trim().toLowerCase() !==
    String(profile?.email || '')
      .trim()
      .toLowerCase();
  const cccdChanged = values.soCccd.trim() !== String(profile?.soCccd || '').trim();
  return hoTenChanged || phoneChanged || emailChanged || cccdChanged;
}

export default function useSuaThongTinForm({
  profile,
  isKhachHang = false,
  onSubmitProfile,
  onResubmitSeller = null,
  onShowToast,
}) {
  const canEditHoTen = canEditKhachHangHoTen(profile, isKhachHang);
  const canEditIdentity = canEditKhachHangIdentity(profile, isKhachHang);
  const isRejectedSeller = Boolean(
    isKhachHang && profile?.laKhBan && profile?.trangThaiDuyet === 'TU_CHOI',
  );
  const [values, setValues] = useState(() => buildProfileFormValues(profile, { isKhachHang }));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isResubmitConfirmOpen, setIsResubmitConfirmOpen] = useState(false);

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
    const message = validateProfileField(name, value, {
      isKhachHang,
      isCccdRequired: isRejectedSeller,
    });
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
    setIsResubmitConfirmOpen(false);
  };

  const buildPayload = () => {
    if (!isKhachHang) {
      return {
        hoTen: values.hoTen.trim(),
        ngaySinh: values.ngaySinh,
        gioiTinh: values.gioiTinh,
        diaChi: values.diaChi.trim(),
      };
    }

    return {
      hoTen: canEditHoTen ? values.hoTen.trim() : profile?.hoTen || '',
      ngaySinh: values.ngaySinh || null,
      gioiTinh: values.gioiTinh || null,
      diaChi: values.diaChi.trim() || null,
      soDienThoai: canEditIdentity ? values.soDienThoai.trim() : profile?.soDienThoai || '',
      email: canEditIdentity ? values.email.trim().toLowerCase() || null : profile?.email || null,
      soCccd: canEditIdentity ? values.soCccd.trim() || null : profile?.soCccd || null,
    };
  };

  const executeSave = async ({ resubmit = false } = {}) => {
    try {
      const responseData = await onSubmitProfile(buildPayload());
      if (resubmit && onResubmitSeller) {
        await onResubmitSeller();
        setIsResubmitConfirmOpen(false);
        if (onShowToast) {
          onShowToast('Đã cập nhật thông tin và gửi lại yêu cầu duyệt đăng tin bán', 'success');
        }
        return;
      }

      if (onShowToast) {
        onShowToast(responseData?.message || 'Cập nhật thông tin cá nhân thành công', 'success');
      }
    } catch (error) {
      setIsResubmitConfirmOpen(false);
      const responseData = error?.response?.data;
      const backendErrors = responseData?.errors;
      const editableFields = getEditableFields(isKhachHang, canEditIdentity, canEditHoTen);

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

      const fallbackMessage =
        responseData?.message || 'Không thể cập nhật thông tin cá nhân lúc này';
      setServerError(fallbackMessage);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateAllProfileFields(values, {
      isKhachHang,
      canEditIdentity,
      canEditHoTen,
      isCccdRequired: isRejectedSeller,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setServerError('');
      return;
    }

    if (isRejectedSeller && !hasChangedAnyResubmitField(values, profile)) {
      setServerError(
        'Vui lòng chỉnh sửa ít nhất một thông tin (Họ tên, SĐT, Email hoặc Số CCCD) trước khi gửi duyệt lại.',
      );
      return;
    }

    setErrors({});
    setServerError('');

    if (isRejectedSeller) {
      setIsResubmitConfirmOpen(true);
      return;
    }

    await executeSave();
  };

  const closeResubmitConfirm = () => {
    setIsResubmitConfirmOpen(false);
  };

  const confirmResubmit = async () => {
    await executeSave({ resubmit: true });
  };

  const errorCount = Object.keys(errors).length;

  return {
    values,
    errors,
    errorCount,
    serverError,
    canEditHoTen,
    canEditIdentity,
    isRejectedSeller,
    isResubmitConfirmOpen,
    handleChange,
    handleBlur,
    handleReset,
    handleSubmit,
    closeResubmitConfirm,
    confirmResubmit,
  };
}
