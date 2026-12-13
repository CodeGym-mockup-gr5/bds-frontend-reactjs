import { useId, useRef } from 'react';
import FieldError from '../../../components/FieldError';
import Icon from '../../../components/Icon';
import resolveAssetUrl from '../../../utils/url';
import { HINH_ANH_MAX } from '../utils/duAnValidation';
import styles from './DuAnForm.module.css';

export default function DuAnImageField({ images, error, disabled }) {
  const errorId = useId();
  const inputId = useId();
  const inputRef = useRef(null);
  const { images: urls, isUploading, addFiles, remove, move } = images;
  const isFull = urls.length >= HINH_ANH_MAX;

  const handleChange = (event) => {
    addFiles(event.target.files);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div>
      <p className={styles.hint}>
        {`JPG/PNG, mỗi ảnh tối đa 5 MB, tối đa ${HINH_ANH_MAX} ảnh. Ảnh đầu tiên là ảnh đại diện.`}
      </p>
      <ul className={styles.imageGrid} aria-describedby={error ? errorId : undefined}>
        {urls.map((url, index) => (
          <li key={url} className={styles.imageItem}>
            <img
              src={resolveAssetUrl(url)}
              alt={`Ảnh dự án ${index + 1}`}
              className={styles.image}
            />
            {index === 0 && <span className={styles.coverBadge}>Ảnh đại diện</span>}
            <div className={styles.imageActions}>
              <button
                type="button"
                className={styles.iconButton}
                aria-label={`Đưa ảnh ${index + 1} lên trước`}
                disabled={disabled || index === 0}
                onClick={() => move(index, -1)}
              >
                <Icon name="arrowUp" />
              </button>
              <button
                type="button"
                className={styles.iconButton}
                aria-label={`Đưa ảnh ${index + 1} ra sau`}
                disabled={disabled || index === urls.length - 1}
                onClick={() => move(index, 1)}
              >
                <Icon name="arrowDown" />
              </button>
              <button
                type="button"
                className={`${styles.iconButton} ${styles.iconDanger}`}
                aria-label={`Xóa ảnh ${index + 1}`}
                disabled={disabled}
                onClick={() => remove(index)}
              >
                <Icon name="trash" />
              </button>
            </div>
          </li>
        ))}
        {!isFull && (
          <li>
            <label
              htmlFor={inputId}
              className={`${styles.addImage} ${disabled ? styles.addImageDisabled : ''}`}
            >
              <Icon name="upload" size={24} />
              {isUploading ? 'Đang tải ảnh...' : 'Thêm ảnh'}
              <input
                id={inputId}
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png"
                multiple
                className={styles.fileInput}
                disabled={disabled}
                onChange={handleChange}
              />
            </label>
          </li>
        )}
      </ul>
      <p className={styles.hint} role="status">{`${urls.length}/${HINH_ANH_MAX} ảnh`}</p>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
