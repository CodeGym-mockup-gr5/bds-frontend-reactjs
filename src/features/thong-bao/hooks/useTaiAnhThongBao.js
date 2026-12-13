import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { uploadHinhAnhThongBao } from '../../../api/thongBaoApi';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';

const ALLOWED_TYPES = ['image/jpeg', 'image/png'];
const MAX_SIZE = 5 * 1024 * 1024;
const MSG_SAI_DINH_DANG = 'Chỉ chấp nhận ảnh định dạng JPG hoặc PNG';
const MSG_QUA_DUNG_LUONG = 'Ảnh tối đa 5 MB';
const MSG_TAI_THAT_BAI = 'Không thể tải ảnh lên lúc này. Vui lòng thử lại.';

export function validateAnhThongBao(file) {
  if (!file || !ALLOWED_TYPES.includes(file.type)) return MSG_SAI_DINH_DANG;
  if (file.size > MAX_SIZE) return MSG_QUA_DUNG_LUONG;
  return '';
}

export default function useTaiAnhThongBao(uploadFn = uploadHinhAnhThongBao) {
  const [error, setError] = useState('');
  const mutation = useMutation({ mutationFn: uploadFn });

  const upload = (file, onUploaded) => {
    const message = validateAnhThongBao(file);
    setError(message);
    if (message) return;

    mutation.mutate(file, {
      onSuccess: (response) => {
        const url = response?.data?.url;
        if (url) {
          onUploaded(url);
          return;
        }
        setError(MSG_TAI_THAT_BAI);
      },
      onError: (err) =>
        setError(findFieldError(err, 'file') || getErrorMessage(err, MSG_TAI_THAT_BAI)),
    });
  };

  const clearError = () => setError('');

  return { upload, isUploading: mutation.isPending, error, clearError };
}
