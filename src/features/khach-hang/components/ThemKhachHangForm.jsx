import { useId } from 'react';
import useThemKhachHangForm from '../hooks/useThemKhachHangForm';
import KhachHangFormField from './KhachHangFormField';
import { AlertCircleIcon, CheckIcon } from './KhachHangIcons';
import styles from './SuaKhachHangForm.module.css';

export default function ThemKhachHangForm({ onSuccess }) {
  const {
    values,
    errors,
    generalError,
    isEmailRequired,
    isCccdRequired,
    isSubmitting,
    handleFieldChange,
    handleFieldBlur,
    handleReset,
    handleSubmit,
  } = useThemKhachHangForm({ onSuccess });

  const maKhId = useId();
  const namId = useId();
  const nuId = useId();
  const muaId = useId();
  const banId = useId();

  return (
    <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
      {generalError && (
        <div className={styles.generalError} role="alert">
          <AlertCircleIcon size={16} />
          <span>{generalError}</span>
        </div>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Thông tin cá nhân & liên hệ</h2>
        <div className={styles.grid2Col}>
          <div className={styles.field}>
            <label htmlFor={maKhId} className={styles.labelBlock}>
              <span className={styles.labelRow}>
                <span className={styles.labelText}>Mã khách hàng</span>
              </span>
              <input
                id={maKhId}
                type="text"
                value=""
                placeholder="Hệ thống tự cấp phát"
                readOnly
                disabled
                className={`${styles.input} ${styles.inputLocked}`}
              />
            </label>
          </div>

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
            required={isEmailRequired}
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
            helperText="Kiểm tra kỹ số CCCD. Muốn sửa sau khi lưu phải nhờ Admin."
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
          />

          <KhachHangFormField
            label="Tên đăng nhập (không bắt buộc)"
            name="tenDangNhap"
            value={values.tenDangNhap}
            placeholder="VD: nguyenvanan"
            maxLength={50}
            disabled={isSubmitting}
            error={errors.tenDangNhap}
            helperText="Nếu nhập tên đăng nhập, hệ thống sẽ gửi email mời khách hàng thiết lập mật khẩu."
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
          </div>
        </div>
      </section>

      <div className={styles.footer}>
        <button
          type="button"
          className={styles.resetButton}
          disabled={isSubmitting}
          onClick={handleReset}
        >
          Nhập lại
        </button>
        <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
          <CheckIcon size={16} />
          <span>{isSubmitting ? 'Đang lưu...' : 'Hoàn tất'}</span>
        </button>
      </div>
    </form>
  );
}
