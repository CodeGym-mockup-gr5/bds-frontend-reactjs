import { useId } from 'react';
import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import { LY_DO_TU_CHOI_MAX_LENGTH } from '../constants/nhuCauOptions';
import styles from './XuLyNhuCauModal.module.css';

export default function TuChoiNhuCauModal({ form }) {
  const { target, lyDo, error, isPending } = form;
  const formId = useId();
  const fieldId = `${formId}-ly-do`;
  const errorId = `${fieldId}-error`;
  const counterId = `${fieldId}-counter`;

  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <Modal
      isOpen={Boolean(target)}
      onClose={isPending ? undefined : form.close}
      closeOnBackdropClick={false}
      title={`Từ chối nhu cầu ${target?.maNc || ''}`.trim()}
      maxWidth="560px"
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={form.close}
            disabled={isPending}
          >
            Hủy
          </button>
          <button
            type="submit"
            form={formId}
            className={styles.dangerButton}
            disabled={isPending}
            aria-busy={isPending}
          >
            {isPending ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <Icon name="close" />
            )}
            {isPending ? 'Đang gửi...' : 'Từ chối'}
          </button>
        </div>
      }
    >
      <form id={formId} className={styles.form} onSubmit={handleSubmit} noValidate>
        <p className={styles.description}>
          {'Khách hàng: '}
          <strong>{target?.tenKhachHang}</strong>
          {target?.maKh ? ` (${target.maKh})` : ''}
        </p>
        <label htmlFor={fieldId} className={styles.label}>
          Lý do
          <span className={styles.required} aria-hidden="true">
            {' *'}
          </span>
        </label>
        <textarea
          id={fieldId}
          name="lyDo"
          rows={4}
          maxLength={LY_DO_TU_CHOI_MAX_LENGTH}
          placeholder="VD: Thông tin diện tích chưa rõ ràng"
          value={lyDo}
          disabled={isPending}
          className={error ? `${styles.textarea} ${styles.invalid}` : styles.textarea}
          aria-required="true"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${errorId} ${counterId}` : counterId}
          onChange={(event) => form.change(event.target.value)}
          onBlur={form.blur}
        />
        <div className={styles.hintRow}>
          {error ? (
            <p id={errorId} className={styles.error} role="alert">
              <Icon name="warning" size={16} />
              {error}
            </p>
          ) : (
            <span />
          )}
          <span id={counterId} className={styles.counter}>
            {`${lyDo.length}/${LY_DO_TU_CHOI_MAX_LENGTH}`}
          </span>
        </div>
      </form>
    </Modal>
  );
}
