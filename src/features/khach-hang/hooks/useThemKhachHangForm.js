import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createKhachHang } from '../../../api/khachHangApi';
import { KHACH_HANG_LIST_QUERY_KEY } from './useDanhSachKhachHang';
import {
  CREATE_KHACH_HANG_FIELDS,
  CREATE_KHACH_HANG_INITIAL_VALUES,
  validateCreateKhachHangField,
  validateCreateKhachHangForm,
} from '../utils/khachHangValidation';

export default function useThemKhachHangForm({ onSuccess }) {
  const queryClient = useQueryClient();
  const [values, setValues] = useState(CREATE_KHACH_HANG_INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const mutation = useMutation({
    mutationFn: (payload) => createKhachHang(payload),
  });

  const handleFieldChange = (name, nextValue) => {
    const nextValues = { ...values, [name]: nextValue };
    setValues(nextValues);
    setGeneralError('');
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      if (
        (name === 'laKhMua' || name === 'laKhBan') &&
        (nextValues.laKhMua || nextValues.laKhBan)
      ) {
        delete next.laKhMua;
      }
      if (name === 'tenDangNhap' && !String(nextValue || '').trim() && next.email) {
        const emailError = validateCreateKhachHangField('email', nextValues.email, nextValues);
        if (!emailError) {
          delete next.email;
        }
      }
      if (name === 'laKhBan' && !nextValue && next.soCccd) {
        const cccdError = validateCreateKhachHangField('soCccd', nextValues.soCccd, nextValues);
        if (!cccdError) {
          delete next.soCccd;
        }
      }
      return next;
    });
  };

  const handleFieldBlur = (name, currentValue) => {
    const nextValues = { ...values, [name]: currentValue };
    const message = validateCreateKhachHangField(name, currentValue, nextValues);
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

  const handleReset = () => {
    setValues(CREATE_KHACH_HANG_INITIAL_VALUES);
    setErrors({});
    setGeneralError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateCreateKhachHangForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setGeneralError('');
      return;
    }

    setErrors({});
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
      tenDangNhap: values.tenDangNhap.trim() || null,
    };

    try {
      const responseData = await mutation.mutateAsync(payload);
      queryClient.invalidateQueries({ queryKey: [KHACH_HANG_LIST_QUERY_KEY] });
      if (onSuccess) {
        onSuccess(responseData);
      }
    } catch (error) {
      const responseData = error?.response?.data;
      const backendErrors = responseData?.errors;

      if (Array.isArray(backendErrors) && backendErrors.length > 0) {
        const mapped = {};
        const unmatched = [];
        backendErrors.forEach((item) => {
          if (item?.field && CREATE_KHACH_HANG_FIELDS.includes(item.field) && item?.message) {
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
        responseData?.message || 'Không thể thêm khách hàng lúc này. Vui lòng thử lại.',
      );
    }
  };

  return {
    values,
    errors,
    generalError,
    isEmailRequired: Boolean(values.tenDangNhap.trim()),
    isCccdRequired: Boolean(values.laKhBan),
    isSubmitting: mutation.isPending,
    handleFieldChange,
    handleFieldBlur,
    handleReset,
    handleSubmit,
  };
}
