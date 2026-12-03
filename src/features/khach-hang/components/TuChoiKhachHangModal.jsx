import { useId, useState } from 'react';
import Modal from '../../../components/Modal';
import { formatPhone } from '../../../utils/format';
import { XIcon } from './KhachHangIcons';
import styles from './TuChoiKhachHangModal.module.css';

const LY_DO_GOI_Y = [
  'Số CCCD không hợp lệ hoặc không khớp thông tin',
  'Số điện thoại không liên hệ được',
  'Email không hợp lệ hoặc không chính xác',
  'Thông tin cá nhân chưa đầy đủ hoặc cần bổ sung lại',
];

const MAX_LENGTH = 255;

function TuChoiKhachHangModalBody({
  khachHang,
  isRejecting,
  lyDo,
  error,
  onChangeLyDo,
  onSelectSuggestion,
}) {
  const textareaId = useId();
  const errorId = useId();
  const maKh = khachHang ? khachHang.maKh || `KH${String(khachHang.id).padStart(3, '0')}` : '';

  return (
    <div className={styles.content}>
      <p className={styles.description}>
        Xác nhận từ chối yêu cầu đăng tin bán cho khách hàng sau:
      </p>

      <dl className={styles.summaryList}>
        <div className={styles.summaryRow}>
          <dt className={styles.summaryLabel}>Mã khách hàng</dt>
          <dd className={`${styles.summaryValue} ${styles.codeValue}`}>{maKh}</dd>
        </div>
        <div className={styles.summaryRow}>
          <dt className={styles.summaryLabel}>Họ và tên</dt>
          <dd className={styles.summaryValue}>{khachHang?.hoTen || '—'}</dd>
        </div>
        <div className={styles.summaryRow}>
          <dt className={styles.summaryLabel}>Số CCCD</dt>
          <dd className={`${styles.summaryValue} ${styles.tabularValue}`}>
            {khachHang?.soCccd || '—'}
          </dd>
        </div>
        <div className={styles.summaryRow}>
          <dt className={styles.summaryLabel}>Số điện thoại</dt>
          <dd className={`${styles.summaryValue} ${styles.tabularValue}`}>
            {khachHang?.soDienThoai ? formatPhone(khachHang.soDienThoai) : '—'}
          </dd>
        </div>
        <div className={styles.summaryRow}>
          <dt className={styles.summaryLabel}>Email</dt>
          <dd className={styles.summaryValue}>{khachHang?.email || '—'}</dd>
        </div>
      </dl>

      <div className={styles.suggestionGroup}>
        <span className={styles.groupLabel}>Gợi ý lý do nhanh (bấm để chọn, có thể sửa lại):</span>
        <div className={styles.chipList}>
          {LY_DO_GOI_Y.map((suggestion) => {
            const isActive = lyDo.trim() === suggestion;
            return (
              <button
                key={suggestion}
                type="button"
                className={`${styles.chip} ${isActive ? styles.chipActive : ''}`}
                disabled={isRejecting}
                onClick={() => onSelectSuggestion(suggestion)}
              >
                {suggestion}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor={textareaId} className={styles.fieldGroup}>
          <span className={styles.labelRow}>
            <span className={styles.fieldLabel}>
              Lý do từ chối <span className={styles.requiredMark}>*</span>
            </span>
            <span className={styles.charCount}>{`${lyDo.length}/${MAX_LENGTH}`}</span>
          </span>
          <textarea
            id={textareaId}
            rows={3}
            maxLength={MAX_LENGTH}
            value={lyDo}
            disabled={isRejecting}
            placeholder="Nhập lý do từ chối để khách hàng biết và chỉnh sửa lại thông tin..."
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => onChangeLyDo(event.target.value)}
            className={`${styles.textarea} ${error ? styles.textareaError : ''}`}
          />
        </label>
        {error && (
          <p id={errorId} className={styles.errorText} role="alert">
            {error}
          </p>
        )}
      </div>

      <p className={styles.noteText}>
        Khách hàng sẽ thấy lý do này để chỉnh sửa lại Số CCCD, Email, SĐT và gửi duyệt lại.
      </p>
    </div>
  );
}

export default function TuChoiKhachHangModal({
  khachHang,
  isRejecting,
  serverError = '',
  onClearServerError = null,
  onClose,
  onConfirm,
}) {
  const [lyDo, setLyDo] = useState('');
  const [error, setError] = useState('');
  const displayError = error || serverError;

  const handleChangeLyDo = (nextValue) => {
    setLyDo(nextValue);
    if (error && nextValue.trim()) {
      setError('');
    }
    if (serverError) {
      onClearServerError?.();
    }
  };

  const handleSelectSuggestion = (suggestion) => {
    setLyDo(suggestion);
    setError('');
    if (serverError) {
      onClearServerError?.();
    }
  };

  const handleClose = () => {
    setLyDo('');
    setError('');
    onClose?.();
  };

  const handleSubmit = () => {
    const trimmed = lyDo.trim();
    if (!trimmed) {
      setError('Vui lòng nhập lý do từ chối');
      return;
    }
    onConfirm(trimmed);
  };

  return (
    <Modal
      isOpen={Boolean(khachHang)}
      onClose={isRejecting ? undefined : handleClose}
      closeOnBackdropClick={false}
      maxWidth="540px"
      title="Từ chối yêu cầu đăng tin bán"
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={handleClose}
            disabled={isRejecting}
          >
            Hủy
          </button>
          <button
            type="button"
            className={styles.rejectConfirmButton}
            onClick={handleSubmit}
            disabled={isRejecting}
          >
            <XIcon size={14} />
            <span>{isRejecting ? 'Đang từ chối...' : 'Xác nhận từ chối'}</span>
          </button>
        </div>
      }
    >
      {khachHang && (
        <TuChoiKhachHangModalBody
          key={khachHang.id}
          khachHang={khachHang}
          isRejecting={isRejecting}
          lyDo={lyDo}
          error={displayError}
          onChangeLyDo={handleChangeLyDo}
          onSelectSuggestion={handleSelectSuggestion}
        />
      )}
    </Modal>
  );
}
