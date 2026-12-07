import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateKhachHang } from '../../../api/khachHangApi';
import { findFieldError } from '../../../utils/apiError';
import { KHACH_HANG_DETAIL_QUERY_KEY } from './useChiTietKhachHang';
import { KHACH_HANG_LIST_QUERY_KEY } from './useDanhSachKhachHang';
import {
  UPDATE_KHACH_HANG_FIELDS,
  buildUpdateKhachHangValues,
  validateUpdateKhachHangField,
  validateUpdateKhachHangForm,
} from '../utils/khachHangValidation';

export default function useSuaKhachHangForm({ khachHang, onSuccess }) {
  const queryClient = useQueryClient();
  const hasAccount = Boolean(khachHang?.taiKhoanId);

  const [values, setValues] = useState(() => buildUpdateKhachHangValues(khachHang));
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [loaiKhachErrors, setLoaiKhachErrors] = useState({});
  const [isConfirmXoaCccdOpen, setIsConfirmXoaCccdOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: (payload) => updateKhachHang(khachHang.id, payload),
  });

  const handleFieldChange = (name, nextValue) => {
    const nextValues = { ...values, [name]: nextValue };
    setValues(nextValues);
    setGeneralError('');
    if (name === 'laKhMua' || name === 'laKhBan') {
      setLoaiKhachErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      if (name === 'laKhMua' || name === 'laKhBan') {
        if (nextValues.laKhMua || nextValues.laKhBan) {
          delete next.laKhMua;
        }
      }
      if (name === 'laKhBan' && !nextValue && next.soCccd) {
        const cccdError = validateUpdateKhachHangField('soCccd', nextValues.soCccd, nextValues, {
          hasAccount,
        });
        if (!cccdError) {
          delete next.soCccd;
        }
      }
      return next;
    });
  };

  const handleFieldBlur = (name, currentValue) => {
    const nextValues = { ...values, [name]: currentValue };
    const message = validateUpdateKhachHangField(name, currentValue, nextValues, { hasAccount });
    setErrors((prev) => {
      const next = { ...prev };
      if (!message) {
        delete next[name];
      } else {
        next[name] = message;
      }
      return next;
    });
  };

  const submitUpdate = async () => {
    setErrors({});
    setLoaiKhachErrors({});
    setGeneralError('');

    const payload = {
      hoTen: values.hoTen.trim(),
      laKhMua: Boolean(values.laKhMua),
      laKhBan: Boolean(values.laKhBan),
      ngaySinh: values.ngaySinh || null,
      gioiTinh: values.gioiTinh || null,
      diaChi: values.diaChi.trim() || null,
      soDienThoai: values.soDienThoai.trim(),
      email: values.email.trim() || null,
      soCccd: values.soCccd.trim() || null,
    };

    try {
      const responseData = await mutation.mutateAsync(payload);
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_LIST_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [KHACH_HANG_DETAIL_QUERY_KEY, String(khachHang.id)],
      });
      if (onSuccess) {
        onSuccess(responseData);
      }
    } catch (error) {
      if (error?.response?.status === 409) {
        const conflictErrors = {};
        ['laKhMua', 'laKhBan'].forEach((field) => {
          const message = findFieldError(error, field);
          if (message) {
            conflictErrors[field] = message;
          }
        });
        if (Object.keys(conflictErrors).length > 0) {
          setLoaiKhachErrors(conflictErrors);
          return;
        }
      }

      const responseData = error?.response?.data;
      const backendErrors = responseData?.errors;

      if (Array.isArray(backendErrors) && backendErrors.length > 0) {
        const mapped = {};
        const unmatched = [];
        backendErrors.forEach((item) => {
          if (item?.field && UPDATE_KHACH_HANG_FIELDS.includes(item.field) && item?.message) {
            mapped[item.field] = item.message;
          } else if (item?.message) {
            unmatched.push(item.message);
          }
        });
        if (Object.keys(mapped).length > 0) {
          setErrors(mapped);
        }
        if (unmatched.length > 0) {
          setGeneralError(unmatched.join('. '));
        }
        return;
      }

      setGeneralError(
        responseData?.message ||
          'Không thể cập nhật thông tin khách hàng lúc này. Vui lòng thử lại.',
      );
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateUpdateKhachHangForm(values, { hasAccount });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setGeneralError('');
      return;
    }

    if (khachHang?.soCccd && !values.soCccd.trim()) {
      setIsConfirmXoaCccdOpen(true);
      return;
    }

    submitUpdate();
  };

  const handleConfirmXoaCccd = () => {
    setIsConfirmXoaCccdOpen(false);
    submitUpdate();
  };

  const handleCancelXoaCccd = () => {
    setIsConfirmXoaCccdOpen(false);
  };

  return {
    values,
    errors,
    loaiKhachErrors,
    generalError,
    hasAccount,
    isCccdRequired: Boolean(values.laKhBan),
    isConfirmXoaCccdOpen,
    isSubmitting: mutation.isPending,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
    handleConfirmXoaCccd,
    handleCancelXoaCccd,
  };
}
