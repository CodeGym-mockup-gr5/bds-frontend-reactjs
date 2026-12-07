import { useId } from 'react';
import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import useTaiAnhThongBao from '../hooks/useTaiAnhThongBao';
import useThongBaoForm from '../hooks/useThongBaoForm';
import FormField from './FormField';
import ThongBaoEditor from './ThongBaoEditor';
import fieldStyles from './FormField.module.css';
import styles from './ThongBaoFormModal.module.css';

function NoiDungField({ form, upload, disabled }) {
  const id = useId();
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;

  return (
    <div className={fieldStyles.field}>
      <span id={labelId} className={fieldStyles.label}>
        Nội dung thông báo
        <span className={fieldStyles.required} aria-hidden="true">
          {' *'}
        </span>
      </span>
      <ThongBaoEditor
        key={form.resetCount}
        labelId={labelId}
        errorId={errorId}
        initialValue={form.values.noiDung}
        error={form.errors.noiDung}
        disabled={disabled}
        upload={upload}
        onChange={(value) => form.changeField('noiDung', value)}
        onBlur={(value) => form.blurField('noiDung', value)}
      />
    </div>
  );
}

function ThongBaoFormBody({ formId, form, upload, disabled }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <form id={formId} className={styles.form} onSubmit={handleSubmit} noValidate>
      <FormField label="Ngày" name="ngay" type="date" form={form} disabled={disabled} />
      <FormField
        label="Tên thông báo"
        name="tenThongBao"
        placeholder="VD: Thông báo lịch họp giao ban tháng 11"
        maxLength={255}
        form={form}
        disabled={disabled}
      />
      <NoiDungField form={form} upload={upload} disabled={disabled} />
      <p className={styles.note}>* Thông tin bắt buộc</p>
    </form>
  );
}

export default function ThongBaoFormModal({
  isOpen,
  title,
  initialValues,
  mutation,
  buildMutationInput = undefined,
  onSuccess,
  onError,
  onClose,
}) {
  const formId = useId();
  const form = useThongBaoForm({
    initialValues,
    mutation,
    buildMutationInput,
    onSuccess,
    onError,
  });
  const upload = useTaiAnhThongBao();
  const isLoading = mutation.isPending;
  const isBusy = isLoading || upload.isUploading;

  const handleReset = () => {
    form.reset();
    upload.clearError();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      title={title}
      maxWidth="720px"
      closeOnBackdropClick={false}
      footer={
        <div className={styles.actions}>
          <button type="submit" form={formId} className={styles.primaryButton} disabled={isBusy}>
            <Icon name="check" />
            {isLoading ? 'Đang lưu...' : 'Xác nhận'}
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleReset}
            disabled={isBusy}
          >
            <Icon name="reset" />
            Nhập lại
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onClose}
            disabled={isLoading}
          >
            <Icon name="close" />
            Thoát
          </button>
        </div>
      }
    >
      <ThongBaoFormBody formId={formId} form={form} upload={upload} disabled={isLoading} />
    </Modal>
  );
}
