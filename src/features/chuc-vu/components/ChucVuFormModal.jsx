import { useId } from 'react';
import FieldError from '../../../components/FieldError';
import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import { TEN_CHUC_VU_MAX_LENGTH } from '../constants/chucVuOptions';
import useChucVuForm from '../hooks/useChucVuForm';
import styles from './ChucVuModal.module.css';

export default function ChucVuFormModal({ chucVu = null, mutation, onSuccess, onClose }) {
  const formId = useId();
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const isEdit = Boolean(chucVu);
  const form = useChucVuForm({ chucVu, mutation, onSuccess });
  const isLoading = mutation.isPending;

  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <Modal
      isOpen
      onClose={isLoading ? undefined : onClose}
      title={isEdit ? 'Sửa chức vụ' : 'Thêm chức vụ'}
      maxWidth="480px"
      closeOnBackdropClick={false}
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onClose}
            disabled={isLoading}
          >
            Hủy
          </button>
          <button type="submit" form={formId} className={styles.primaryButton} disabled={isLoading}>
            {isLoading ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <Icon name="check" />
            )}
            {isLoading ? 'Đang lưu...' : 'Lưu'}
          </button>
        </div>
      }
    >
      <form
        id={formId}
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isLoading}
      >
        {form.generalError && (
          <p className={styles.generalError} role="alert">
            <Icon name="warning" size={16} />
            {form.generalError}
          </p>
        )}
        <div className={styles.field}>
          <label htmlFor={inputId} className={styles.label}>
            Tên chức vụ
            <span className={styles.required} aria-hidden="true">
              {' *'}
            </span>
          </label>
          <input
            type="text"
            id={inputId}
            name="ten"
            className={form.error ? `${styles.input} ${styles.invalid}` : styles.input}
            value={form.ten}
            placeholder="VD: Trưởng phòng Môi giới"
            maxLength={TEN_CHUC_VU_MAX_LENGTH}
            disabled={isLoading}
            aria-required="true"
            aria-invalid={form.error ? 'true' : undefined}
            aria-describedby={form.error ? errorId : undefined}
            onChange={(event) => form.changeTen(event.target.value)}
            onBlur={form.blurTen}
          />
          <FieldError id={errorId} message={form.error} />
        </div>
      </form>
    </Modal>
  );
}
