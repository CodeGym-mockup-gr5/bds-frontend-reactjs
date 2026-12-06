import { useId } from 'react';
import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import SelectField from '../../bat-dong-san/components/SelectField';
import TextField from '../../bat-dong-san/components/TextField';
import {
  LOAI_BDS_OPTIONS,
  NHU_CAU_GHI_CHU_MAX_LENGTH,
  VI_TRI_OPTIONS,
} from '../constants/nhuCauOptions';
import KhoangGiaFields from './KhoangGiaFields';
import buttonStyles from './XuLyNhuCauModal.module.css';
import styles from './NhuCauFormModal.module.css';

const UNCHANGED_HINT = 'Hãy chỉnh sửa nội dung trước khi gửi lại';

function FormFooter({ formId, isResend, isPending, isUnchanged, hintId, onClose }) {
  const idleLabel = isResend ? 'Gửi lại' : 'Thêm nhu cầu';
  return (
    <div className={buttonStyles.actions}>
      <button
        type="button"
        className={buttonStyles.secondaryButton}
        onClick={onClose}
        disabled={isPending}
      >
        Hủy
      </button>
      <button
        type="submit"
        form={formId}
        className={buttonStyles.primaryButton}
        disabled={isPending || isUnchanged}
        aria-busy={isPending}
        aria-describedby={isUnchanged ? hintId : undefined}
      >
        {isPending ? (
          <span className={buttonStyles.spinner} aria-hidden="true" />
        ) : (
          <Icon name={isResend ? 'check' : 'plus'} />
        )}
        {isPending ? 'Đang gửi...' : idleLabel}
      </button>
    </div>
  );
}

export default function NhuCauFormModal({ form }) {
  const formId = useId();
  const hintId = useId();
  const { values, errors, generalError, isPending, isDirty, target } = form;
  const isResend = Boolean(target);
  const isUnchanged = isResend && !isDirty;
  const title = isResend ? `Sửa và gửi lại nhu cầu ${target.maNc || ''}`.trim() : 'Thêm nhu cầu';

  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <Modal
      isOpen={form.isOpen}
      onClose={isPending ? undefined : form.close}
      closeOnBackdropClick={false}
      title={title}
      maxWidth="640px"
      footer={
        <FormFooter
          formId={formId}
          isResend={isResend}
          isPending={isPending}
          isUnchanged={isUnchanged}
          hintId={hintId}
          onClose={form.close}
        />
      }
    >
      <form
        id={formId}
        ref={form.formRef}
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isPending}
      >
        {isResend && <p className={styles.subtitle}>Nhu cầu sẽ chuyển về Chờ duyệt</p>}
        {generalError && (
          <p className={styles.formError} role="alert">
            {generalError}
          </p>
        )}
        <fieldset className={styles.fieldset} disabled={isPending}>
          <div className={styles.twoColumns}>
            <SelectField
              name="loaiBds"
              label="Loại bất động sản"
              required
              placeholder="Chọn loại bất động sản"
              value={values.loaiBds}
              options={LOAI_BDS_OPTIONS}
              error={errors.loaiBds}
              onChange={form.change}
              onBlur={form.blur}
            />
            <SelectField
              name="viTri"
              label="Vị trí"
              required
              placeholder="Chọn vị trí"
              value={values.viTri}
              options={VI_TRI_OPTIONS}
              error={errors.viTri}
              onChange={form.change}
              onBlur={form.blur}
            />
          </div>
          <div className={styles.twoColumns}>
            <TextField
              name="dienTichMin"
              label="Diện tích tối thiểu"
              required
              inputMode="decimal"
              placeholder="VD: 60"
              suffix="m²"
              value={values.dienTichMin}
              error={errors.dienTichMin}
              onChange={form.change}
              onBlur={form.blur}
            />
            <TextField
              name="dienTichMax"
              label="Diện tích tối đa"
              required
              inputMode="decimal"
              placeholder="VD: 120"
              suffix="m²"
              value={values.dienTichMax}
              error={errors.dienTichMax}
              onChange={form.change}
              onBlur={form.blur}
            />
          </div>
          <KhoangGiaFields form={form} />
          <TextField
            name="ghiChu"
            label="Ghi chú"
            multiline
            showCounter
            placeholder="VD: Gần trường học, hẻm xe hơi"
            maxLength={NHU_CAU_GHI_CHU_MAX_LENGTH}
            value={values.ghiChu}
            error={errors.ghiChu}
            onChange={form.change}
            onBlur={form.blur}
          />
        </fieldset>
        {isUnchanged && (
          <p id={hintId} className={styles.hint}>
            {UNCHANGED_HINT}
          </p>
        )}
      </form>
    </Modal>
  );
}
