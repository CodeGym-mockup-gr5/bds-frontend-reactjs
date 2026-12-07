import { useId } from 'react';
import FieldError from '../../../components/FieldError';
import useSuaKhachHangForm from '../hooks/useSuaKhachHangForm';
import KhachHangFormField from './KhachHangFormField';
import XoaCccdConfirmModal from './XoaCccdConfirmModal';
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

export default function SuaKhachHangForm({ khachHang, onSuccess }) {
  const {
    values,
    errors,
    loaiKhachErrors,
    generalError,
    hasAccount,
    isCccdRequired,
    isConfirmXoaCccdOpen,
    isSubmitting,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
    handleConfirmXoaCccd,
    handleCancelXoaCccd,
  } = useSuaKhachHangForm({ khachHang, onSuccess });

  const namId = useId();
  const nuId = useId();
  const muaId = useId();
  const banId = useId();
  const isChoDuyet = khachHang?.laKhBan && khachHang?.trangThaiDuyet === 'CHO_DUYET';
  const muaErrorId = useId();
  const banErrorId = useId();
  const muaError = errors.laKhMua || loaiKhachErrors.laKhMua;
  const banError = loaiKhachErrors.laKhBan;
  const loaiKhachDescribedBy =
    [muaError && muaErrorId, banError && banErrorId].filter(Boolean).join(' ') || undefined;

  return (
    <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
      {generalError && (
        <div className={styles.generalError} role="alert">
          <AlertCircleIcon size={16} />
          <span>{generalError}</span>
        </div>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Mã khách hàng (Không thể chỉnh sửa)</h2>
        <div className={styles.grid2Col}>
          <LockedField label="Mã khách hàng" value={khachHang?.maKh} />
        </div>
        <p className={styles.helperText}>Mã khách hàng do hệ thống cấp, không thể chỉnh sửa.</p>
      </section>

      <hr className={styles.separator} />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Thông tin cá nhân & liên hệ</h2>
        <div className={styles.grid2Col}>
          <KhachHangFormField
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

          <KhachHangFormField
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

          <KhachHangFormField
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

          <KhachHangFormField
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

          <KhachHangFormField
            label="Số CCCD"
            name="soCccd"
            value={values.soCccd}
            placeholder="VD: 048095001234"
            maxLength={12}
            required={isCccdRequired}
            disabled={isSubmitting}
            error={errors.soCccd}
            helperText="Khách bán bắt buộc có CCCD. Khách chỉ mua để trống sẽ xóa CCCD."
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />

          <KhachHangFormField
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
          </span>
          <div
            className={styles.roleRow}
            role="group"
            aria-label="Loại khách hàng"
            aria-describedby={loaiKhachDescribedBy}
          >
            <label
              htmlFor={muaId}
              className={`${styles.rolePill} ${values.laKhMua ? styles.rolePillActive : ''}`}
            >
              <input
                id={muaId}
                type="checkbox"
                checked={values.laKhMua}
                aria-invalid={Boolean(muaError)}
                aria-describedby={muaError ? muaErrorId : undefined}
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
                aria-invalid={Boolean(banError)}
                aria-describedby={banError ? banErrorId : undefined}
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
          {muaError && <FieldError id={muaErrorId} message={muaError} />}
          {banError && <FieldError id={banErrorId} message={banError} />}
        </div>
      </section>

      <div className={styles.footer}>
        <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
          <CheckIcon size={16} />
          <span>{isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
        </button>
      </div>

      <XoaCccdConfirmModal
        isOpen={isConfirmXoaCccdOpen}
        soCccd={khachHang?.soCccd}
        onCancel={handleCancelXoaCccd}
        onConfirm={handleConfirmXoaCccd}
      />
    </form>
  );
}
