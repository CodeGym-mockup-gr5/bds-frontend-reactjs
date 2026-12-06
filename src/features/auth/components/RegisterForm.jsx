import { useId } from 'react';
import logoColor from '../../../assets/images/logo-color.png';
import useRegisterForm from '../hooks/useRegisterForm';
import { WarningCircleIcon } from './LoginIcons';
import RegisterField from './RegisterField';
import RegisterFormFooter from './RegisterFormFooter';
import RegisterPasswordFields from './RegisterPasswordFields';
import RegisterPolicyField from './RegisterPolicyField';
import RegisterSkeleton from './RegisterSkeleton';
import styles from './RegisterForm.module.css';

export default function RegisterForm({
  onCancel,
  onSwitchToLogin = null,
  onRegistered = null,
  isLoadingSkeleton = false,
}) {
  const checkboxId = useId();
  const {
    values,
    fieldErrors,
    generalError,
    showPassword,
    showConfirmPassword,
    toggleShowPassword,
    toggleShowConfirmPassword,
    isSubmitting,
    handleFieldChange,
    handleFieldBlur,
    handleSubmit,
  } = useRegisterForm(onRegistered);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <img src={logoColor} alt="REALIA" className={styles.logo} />
        <h2 className={styles.title}>Đăng ký tài khoản</h2>
        <p className={styles.subtitle}>
          Vui lòng điền thông tin bên dưới để tạo tài khoản khách hàng
        </p>
      </div>

      {isLoadingSkeleton ? (
        <RegisterSkeleton />
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {generalError && (
            <div className={styles.generalError} role="alert">
              <WarningCircleIcon className={styles.generalErrorIcon} />
              <span>{generalError}</span>
            </div>
          )}

          <div className={styles.fields}>
            <div className={styles.rowTwoCols}>
              <RegisterField
                name="tenDangNhap"
                label="Tên đăng nhập"
                required
                autoComplete="username"
                placeholder="VD: nguyenvana"
                value={values.tenDangNhap}
                error={fieldErrors.tenDangNhap}
                disabled={isSubmitting}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
              <RegisterField
                name="hoTen"
                label="Họ và tên"
                required
                autoComplete="name"
                placeholder="VD: Nguyễn Văn An"
                value={values.hoTen}
                error={fieldErrors.hoTen}
                disabled={isSubmitting}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
            </div>

            <div className={styles.rowTwoCols}>
              <RegisterField
                name="soDienThoai"
                label="Số điện thoại"
                required
                type="tel"
                autoComplete="tel"
                placeholder="VD: 0905123456"
                value={values.soDienThoai}
                error={fieldErrors.soDienThoai}
                disabled={isSubmitting}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
              <RegisterField
                name="email"
                label="Email"
                required
                type="email"
                autoComplete="email"
                placeholder="VD: nguyenvanan@gmail.com"
                value={values.email}
                error={fieldErrors.email}
                disabled={isSubmitting}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
              />
            </div>

            <RegisterField
              name="soCccd"
              label="Số CCCD"
              required={values.muonDangTinBan}
              optionalText={values.muonDangTinBan ? '' : '(Không bắt buộc)'}
              placeholder="VD: 012345678901"
              value={values.soCccd}
              error={fieldErrors.soCccd}
              disabled={isSubmitting}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
            />

            <RegisterPasswordFields
              values={values}
              fieldErrors={fieldErrors}
              disabled={isSubmitting}
              showPassword={showPassword}
              showConfirmPassword={showConfirmPassword}
              onTogglePassword={toggleShowPassword}
              onToggleConfirmPassword={toggleShowConfirmPassword}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
            />
          </div>

          <div className={styles.sellerOptionBox}>
            <label htmlFor={checkboxId} className={styles.checkboxLabel}>
              <input
                id={checkboxId}
                type="checkbox"
                checked={values.muonDangTinBan}
                onChange={(e) => handleFieldChange('muonDangTinBan', e.target.checked)}
                disabled={isSubmitting}
                className={styles.checkboxInput}
              />
              <span>Bạn có đất, nhà... muốn đăng tin bán không?</span>
            </label>
            <p className={styles.sellerHint}>
              Nếu chọn, tài khoản vẫn dùng ngay để xem BĐS và sẽ gửi Admin duyệt quyền đăng tin bán.
            </p>
          </div>

          <RegisterPolicyField
            checked={values.dongYDieuKhoan}
            error={fieldErrors.dongYDieuKhoan}
            disabled={isSubmitting}
            onChange={(checked) => handleFieldChange('dongYDieuKhoan', checked)}
          />

          <RegisterFormFooter
            isSubmitting={isSubmitting}
            onCancel={onCancel}
            onSwitchToLogin={onSwitchToLogin}
          />
        </form>
      )}
    </div>
  );
}
