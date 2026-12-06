import { useId } from 'react';
import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import { NOI_DUNG_MAX_LENGTH, TEN_BIEU_MAU_MAX_LENGTH } from '../constants/bieuMauOptions';
import useBieuMauForm from '../hooks/useBieuMauForm';
import { EMPTY_BIEU_MAU_FORM, toFormValues } from '../utils/bieuMauValidation';
import BieuMauFileField from './BieuMauFileField';
import BieuMauTextField from './BieuMauTextField';
import styles from './BieuMauModal.module.css';

export default function BieuMauFormModal({ bieuMau = null, mutation, onSuccess, onClose }) {
  const formId = useId();
  const isEdit = Boolean(bieuMau);
  const form = useBieuMauForm({
    initialValues: isEdit ? toFormValues(bieuMau) : EMPTY_BIEU_MAU_FORM,
    isEdit,
    mutation,
    toInput: isEdit ? (payload) => ({ id: bieuMau.id, payload }) : (payload) => payload,
    onSuccess,
  });
  const isLoading = mutation.isPending;

  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <Modal
      isOpen
      onClose={isLoading ? undefined : onClose}
      title={isEdit ? 'Sửa biểu mẫu' : 'Thêm biểu mẫu'}
      maxWidth="560px"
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
            {isLoading ? 'Đang tải lên...' : 'Lưu'}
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
        <BieuMauTextField
          label="Tên biểu mẫu"
          name="tenBieuMau"
          placeholder="VD: Hợp đồng đặt cọc mua bán nhà đất"
          maxLength={TEN_BIEU_MAU_MAX_LENGTH}
          required
          form={form}
          disabled={isLoading}
        />
        <BieuMauTextField
          label="Nội dung"
          name="noiDung"
          placeholder="Mô tả ngắn về biểu mẫu"
          maxLength={NOI_DUNG_MAX_LENGTH}
          multiline
          form={form}
          disabled={isLoading}
        />
        <BieuMauFileField
          form={form}
          currentFileName={isEdit ? bieuMau.tenTep : ''}
          disabled={isLoading}
        />
      </form>
    </Modal>
  );
}
