import { useState } from 'react';
import { findFieldError, getErrorMessage } from '../../../utils/apiError';
import { validateAnhThongBao } from '../../thong-bao/hooks/useTaiAnhThongBao';
import { HINH_ANH_MAX } from '../utils/duAnValidation';
import { useTaiAnhDuAn } from './useDuAnMutations';

const MSG_TAI_THAT_BAI = 'Không thể tải ảnh lên lúc này. Vui lòng thử lại.';
const MSG_QUA_SO_LUONG = `Tối đa ${HINH_ANH_MAX} ảnh cho mỗi dự án`;

export default function useDuAnImages(form) {
  const [uploadingCount, setUploadingCount] = useState(0);
  const mutation = useTaiAnhDuAn();
  const images = form.values.hinhAnh;

  const setImages = (updater) => form.changeField('hinhAnh', updater);
  const failUpload = (error) =>
    form.setError(
      'hinhAnh',
      findFieldError(error, 'file') || getErrorMessage(error, MSG_TAI_THAT_BAI),
    );

  const addFiles = (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const room = HINH_ANH_MAX - images.length - uploadingCount;
    const invalid = files.map(validateAnhThongBao).find(Boolean);
    if (invalid) {
      form.setError('hinhAnh', invalid);
      return;
    }
    if (files.length > room) {
      form.setError('hinhAnh', MSG_QUA_SO_LUONG);
      return;
    }
    form.setError('hinhAnh', '');
    setUploadingCount((count) => count + files.length);
    files.forEach((file) => {
      mutation
        .mutateAsync(file)
        .then((response) => {
          const url = response?.data?.url;
          if (url) setImages((prev) => [...prev, url]);
          else failUpload(null);
        })
        .catch(failUpload)
        .finally(() => setUploadingCount((count) => count - 1));
    });
  };

  const remove = (index) => setImages((prev) => prev.filter((_, i) => i !== index));

  const move = (index, offset) => {
    setImages((prev) => {
      const target = index + offset;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  return { images, isUploading: uploadingCount > 0, addFiles, remove, move };
}
