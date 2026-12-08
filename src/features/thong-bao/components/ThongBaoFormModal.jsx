import { useId, useState } from 'react';
import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import useThongBaoForm from '../hooks/useThongBaoForm';
import FormField from './FormField';
import ThongBaoEditor from './ThongBaoEditor';
import styles from './ThongBaoFormModal.module.css';

function ThongBaoFormBody({ formId, form, disabled, onUploadingChange }) {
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
      <ThongBaoEditor
        label="Nội dung thông báo"
        value={form.values.noiDung}
        error={form.errors.noiDung}
        disabled={disabled}
        onChange={(html) => form.changeField('noiDung', html)}
        onBlur={() => form.blurField('noiDung')}
        onUploadingChange={onUploadingChange}
      />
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
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const form = useThongBaoForm({
    initialValues,
    mutation,
    buildMutationInput,
    onSuccess,
    onError,
  });
  const isBusy = mutation.isPending || isUploadingImage;

  return (
    <Modal
      isOpen={isOpen}
      onClose={isBusy ? undefined : onClose}
      title={title}
      maxWidth="720px"
      closeOnBackdropClick={false}
      footer={
        <div className={styles.actions}>
          <button type="submit" form={formId} className={styles.primaryButton} disabled={isBusy}>
            <Icon name="check" />
            {mutation.isPending ? 'Đang lưu...' : 'Xác nhận'}
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={form.reset}
            disabled={isBusy}
          >
            <Icon name="reset" />
            Nhập lại
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onClose}
            disabled={isBusy}
          >
            <Icon name="close" />
            Thoát
          </button>
        </div>
      }
    >
      <ThongBaoFormBody
        formId={formId}
        form={form}
        disabled={mutation.isPending}
        onUploadingChange={setIsUploadingImage}
      />
    </Modal>
  );
}
