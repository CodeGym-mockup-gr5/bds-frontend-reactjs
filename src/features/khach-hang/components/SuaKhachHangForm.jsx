import { useId } from 'react';
import useSuaKhachHangForm from '../hooks/useSuaKhachHangForm';
import { AlertCircleIcon, CheckIcon, LockIcon } from './KhachHangIcons';
import styles from './SuaKhachHangForm.module.css';

function LockedField({ label, value }) {
  const fieldId = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={fieldId} className={styles.labelBlock}>
        <span className={styles.labelRow}>
          <span className={styles.labelText}>{label}</span>
        </span>
        <span className={styles.inputWrapper}>
          <input
            id={fieldId}
            type="text"
            value={value || '—'}
            readOnly
            disabled
            className={`${styles.input} ${styles.inputLocked}`}
          />
          <span className={styles.inputRightIcon} aria-hidden="true">
            <LockIcon size={16} />
          </span>
        </span>
      </label>
    </div>
  );
}

function FormInputField({
  label,
  name,
  type = 'text',
  value,
  placeholder = '',
  required = false,
  maxLength = undefined,
  disabled = false,
  error = '',
  showErrorIcon = true,
  fullWidth = false,
  onChange,
  onBlur,
}) {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  const hasError = Boolean(error);

  return (
    <div className={`${styles.field} ${fullWidth ? styles.colFull : ''}`}>
      <label htmlFor={fieldId} className={styles.labelBlock}>
        <span className={styles.labelRow}>
          <span className={styles.labelText}>
            {label}
            {required && (
              <span className={styles.requiredMark} aria-hidden="true">
                {' *'}
              </span>
            )}
          </span>
          {hasError && (
            <span id={errorId} className={styles.errorCaption} role="alert">
              {error}
            </span>
          )}
        </span>
        <span className={styles.inputWrapper}>
          <input
            id={fieldId}
            name={name}
            type={type}
            value={value}
            placeholder={placeholder}
            maxLength={maxLength}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={hasError ? errorId : undefined}
            onChange={(event) => onChange(name, event.target.value)}
            onBlur={(event) => onBlur(name, event.target.value)}
            className={`${styles.input} ${hasError ? styles.inputError : ''} ${
              hasError && showErrorIcon ? styles.inputWithIcon : ''
            }`}
          />
          {hasError && showErrorIcon && (
            <span className={styles.inputErrorIcon} aria-hidden="true">
              <AlertCircleIcon size={16} />
            </span>
          )}
        </span>
      </label>
    </div>
  );
}

export default function SuaKhachHangForm({ khachHang, onSuccess }) {
  const {
    values,
    errors,
    generalError,
    hasAccount,
    isSubmitting,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
  } = useSuaKhachHangForm({ khachHang, onSuccess });

  const namId = useId();
  const nuId = useId();
  const muaId = useId();
  const banId = useId();
  const isChoDuyet = khachHang?.laKhBan && khachHang?.trangThaiDuyet === 'CHO_DUYET';

  return (
    <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
      {generalError && (
        <div className={styles.generalError} role="alert">
          <AlertCircleIcon size={16} />
          <span>{generalError}</span>
        </div>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Thông tin định danh (Không thể chỉnh sửa)</h2>
        <div className={styles.grid2Col}>
          <LockedField label="Mã khách hàng" value={khachHang?.maKh} />
          <LockedField label="Số CCCD" value={khachHang?.soCccd} />
        </div>
        <p className={styles.helperText}>
          Mã khách hàng và Số CCCD được cố định, không thể chỉnh sửa.
        </p>
      </section>

      <hr className={styles.separator} />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Thông tin cá nhân & liên hệ</h2>
        <div className={styles.grid2Col}>
          <FormInputField
            label="Họ và tên"
            name="hoTen"
            value={values.hoTen}
            placeholder="VD: Nguyễn Văn An"
            maxLength={45}
            required
            disabled={isSubmitting}
            error={errors.hoTen}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />

          <FormInputField
            label="Ngày sinh"
            name="ngaySinh"
            type="date"
            value={values.ngaySinh}
            disabled={isSubmitting}
            error={errors.ngaySinh}
            showErrorIcon={false}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />

          <div className={styles.field}>
            <span className={styles.labelRow}>
              <span className={styles.labelText}>Giới tính</span>
            </span>
            <div className={styles.radioGroup} role="radiogroup" aria-label="Giới tính">
              <label htmlFor={namId} className={styles.radioLabel}>
                <input
                  id={namId}
                  type="radio"
                  name="gioiTinh"
                  value="NAM"
                  checked={values.gioiTinh === 'NAM'}
                  disabled={isSubmitting}
                  onChange={(event) => handleFieldChange('gioiTinh', event.target.value)}
                  className={styles.radioInput}
                />
                <span>Nam</span>
              </label>
              <label htmlFor={nuId} className={styles.radioLabel}>
                <input
                  id={nuId}
                  type="radio"
                  name="gioiTinh"
                  value="NU"
                  checked={values.gioiTinh === 'NU'}
                  disabled={isSubmitting}
                  onChange={(event) => handleFieldChange('gioiTinh', event.target.value)}
                  className={styles.radioInput}
                />
                <span>Nữ</span>
              </label>
            </div>
          </div>

          <FormInputField
            label="Số điện thoại"
            name="soDienThoai"
            type="tel"
            value={values.soDienThoai}
            placeholder="VD: 0905123456"
            required
            disabled={isSubmitting}
            error={errors.soDienThoai}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />

          <FormInputField
            label="Email"
            name="email"
            type="email"
            value={values.email}
            placeholder="VD: nguyenvanan@gmail.com"
            maxLength={254}
            required={hasAccount}
            disabled={isSubmitting}
            error={errors.email}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />

          <FormInputField
            label="Địa chỉ"
            name="diaChi"
            value={values.diaChi}
            placeholder="VD: 45 Nguyễn Văn Linh, Hải Châu, Đà Nẵng"
            maxLength={255}
            fullWidth
            disabled={isSubmitting}
            error={errors.diaChi}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />
        </div>
      </section>

      <hr className={styles.separator} />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Phân loại khách hàng</h2>
        <div className={styles.field}>
          <span className={styles.labelRow}>
            <span className={styles.labelText}>
              Loại khách hàng
              <span className={styles.requiredMark} aria-hidden="true">
                {' *'}
              </span>
            </span>
            {errors.laKhMua && (
              <span className={styles.errorCaption} role="alert">
                {errors.laKhMua}
              </span>
            )}
          </span>
          <div className={styles.roleRow}>
            <label
              htmlFor={muaId}
              className={`${styles.rolePill} ${values.laKhMua ? styles.rolePillActive : ''}`}
            >
              <input
                id={muaId}
                type="checkbox"
                checked={values.laKhMua}
                disabled={isSubmitting}
                onChange={(event) => handleFieldChange('laKhMua', event.target.checked)}
                className={styles.checkboxInput}
              />
              <span>Khách mua</span>
            </label>

            <label
              htmlFor={banId}
              className={`${styles.rolePill} ${values.laKhBan ? styles.rolePillActive : ''}`}
            >
              <input
                id={banId}
                type="checkbox"
                checked={values.laKhBan}
                disabled={isSubmitting}
                onChange={(event) => handleFieldChange('laKhBan', event.target.checked)}
                className={styles.checkboxInput}
              />
              <span>Khách bán</span>
            </label>

            {values.laKhBan && (
              <span className={isChoDuyet ? styles.statusPending : styles.statusApproved}>
                {isChoDuyet ? '• Chờ duyệt đăng tin' : '• Đã duyệt đăng tin'}
              </span>
            )}
          </div>
        </div>
      </section>

      <div className={styles.footer}>
        <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
          <CheckIcon size={16} />
          <span>{isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
        </button>
      </div>
    </form>
  );
}
