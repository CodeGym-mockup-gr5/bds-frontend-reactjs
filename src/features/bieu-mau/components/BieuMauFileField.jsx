import { useId, useRef } from 'react';
import Icon from '../../../components/Icon';
import { MSG_TEP_CONG_KHAI, TEP_ACCEPT } from '../constants/bieuMauOptions';
import BieuMauFileIcon from './BieuMauFileIcon';
import styles from './BieuMauField.module.css';

export default function BieuMauFileField({ form, currentFileName = '', disabled = false }) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const inputRef = useRef(null);
  const error = form.errors.tep;
  const selectedFile = form.values.tep;
  const isRequired = !currentFileName;

  const handleChange = (event) => {
    const file = event.target.files?.[0];
    if (inputRef.current) inputRef.current.value = '';
    if (file) form.selectTep(file);
  };

  return (
    <div className={styles.field}>
      <span className={styles.label}>
        Tệp biểu mẫu
        {isRequired && (
          <span className={styles.required} aria-hidden="true">
            {' *'}
          </span>
        )}
      </span>
      <div className={`${styles.filePicker} ${error ? styles.invalid : ''}`}>
        <label htmlFor={id} className={styles.fileButton} aria-disabled={disabled}>
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={TEP_ACCEPT}
            className={styles.fileInput}
            disabled={disabled}
            aria-required={isRequired ? 'true' : undefined}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            onChange={handleChange}
          />
          <Icon name="upload" />
          Chọn tệp
        </label>
        <span className={styles.fileName}>
          {selectedFile || currentFileName ? (
            <>
              <BieuMauFileIcon fileName={selectedFile?.name ?? currentFileName} />
              {selectedFile ? selectedFile.name : `Tệp hiện tại: ${currentFileName}`}
              {selectedFile && (
                <button
                  type="button"
                  className={styles.clearButton}
                  onClick={form.clearTep}
                  disabled={disabled}
                  aria-label="Bỏ chọn tệp"
                >
                  <Icon name="close" />
                </button>
              )}
            </>
          ) : (
            'Chưa chọn tệp (PDF, DOC, DOCX, XLS, XLSX, tối đa 10 MB)'
          )}
        </span>
      </div>
      <p id={hintId} className={styles.hint}>
        {MSG_TEP_CONG_KHAI}
      </p>
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          <Icon name="warning" size={16} />
          {error}
        </p>
      )}
    </div>
  );
}
