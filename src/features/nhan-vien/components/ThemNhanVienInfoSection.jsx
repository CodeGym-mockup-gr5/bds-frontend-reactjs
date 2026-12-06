import FieldError from '../../../components/FieldError';
import { LockIcon, UserHeaderIcon } from './NhanVienIcons';
import NhanVienTextField from './NhanVienTextField';

export default function ThemNhanVienInfoSection({
  formData,
  errors,
  touched,
  setField,
  handleBlur,
  styles,
  isEdit = false,
}) {
  const showError = (name) => Boolean(touched[name] && errors[name]);
  const errorOf = (name) => (showError(name) ? errors[name] : '');

  return (
    <section aria-labelledby="section-employee-info">
      <div className={styles.sectionHeader}>
        <UserHeaderIcon className={styles.sectionIcon} size={22} />
        <h2 id="section-employee-info" className={styles.sectionTitle}>
          Thông tin nhân viên
        </h2>
      </div>

      <div className={styles.grid2Col}>
        {/* Mã nhân viên */}
        <div className={styles.field}>
          <label htmlFor="field-maNv" className={styles.label}>
            <span className={styles.labelRow}>
              <span>
                <span>Mã nhân viên</span>
                {isEdit && <LockIcon size={14} className={styles.labelLockIcon} />}
              </span>
            </span>
            <span className={styles.inputWrapper}>
              <input
                id="field-maNv"
                name="maNv"
                type="text"
                className={`${styles.input} ${styles.inputReadOnly}`}
                placeholder={isEdit ? '' : 'Hệ thống tự cấp phát'}
                value={isEdit ? formData.maNv || '' : ''}
                readOnly
                aria-label={
                  isEdit ? 'Mã nhân viên (chỉ đọc)' : 'Mã nhân viên do hệ thống tự cấp phát'
                }
              />
              {isEdit && (
                <span className={styles.inputLockBadge} aria-hidden="true">
                  <LockIcon size={16} />
                </span>
              )}
            </span>
          </label>
          <FieldError id="error-maNv" />
        </div>

        <NhanVienTextField
          name="hoTen"
          label="Họ và tên"
          value={formData.hoTen}
          error={errorOf('hoTen')}
          styles={styles}
          maxLength={45}
          placeholder="VD: Nguyễn Văn A"
          onChange={setField}
          onBlur={handleBlur}
        />

        <NhanVienTextField
          name="ngaySinh"
          label="Ngày sinh"
          value={formData.ngaySinh}
          error={errorOf('ngaySinh')}
          styles={styles}
          type="date"
          placeholder="dd/MM/yyyy"
          inputClassName={styles.dateInput}
          onChange={setField}
          onBlur={handleBlur}
        />

        {/* Giới tính */}
        <div className={styles.field}>
          <div>
            <div className={styles.labelRow}>
              <span className={styles.labelTitle}>
                Giới tính <span className={styles.requiredMark}>*</span>
              </span>
            </div>
            <div
              className={styles.radioGroup}
              role="radiogroup"
              aria-label="Giới tính"
              aria-describedby={showError('gioiTinh') ? 'error-gioiTinh' : undefined}
            >
              <label htmlFor="field-gioiTinh-nam" className={styles.radioLabel}>
                <input
                  id="field-gioiTinh-nam"
                  type="radio"
                  name="gioiTinh"
                  value="NAM"
                  checked={formData.gioiTinh === 'NAM'}
                  onChange={(e) => setField('gioiTinh', e.target.value)}
                  onBlur={() => handleBlur('gioiTinh')}
                  className={styles.radioInput}
                />
                <span>Nam</span>
              </label>
              <label htmlFor="field-gioiTinh-nu" className={styles.radioLabel}>
                <input
                  id="field-gioiTinh-nu"
                  type="radio"
                  name="gioiTinh"
                  value="NU"
                  checked={formData.gioiTinh === 'NU'}
                  onChange={(e) => setField('gioiTinh', e.target.value)}
                  onBlur={() => handleBlur('gioiTinh')}
                  className={styles.radioInput}
                />
                <span>Nữ</span>
              </label>
            </div>
          </div>
          <FieldError id="error-gioiTinh" message={errorOf('gioiTinh')} />
        </div>

        <NhanVienTextField
          name="diaChi"
          label="Địa chỉ"
          value={formData.diaChi}
          error={errorOf('diaChi')}
          styles={styles}
          maxLength={255}
          placeholder="VD: 123 Đường ABC, Quận 1, TP. HCM"
          fieldClassName={styles.colFull}
          onChange={setField}
          onBlur={handleBlur}
        />

        <NhanVienTextField
          name="soDienThoai"
          label="Số điện thoại"
          value={formData.soDienThoai}
          error={errorOf('soDienThoai')}
          styles={styles}
          placeholder="VD: 0912 345 678"
          onChange={setField}
          onBlur={handleBlur}
        />

        <NhanVienTextField
          name="email"
          label="Email"
          value={formData.email}
          error={errorOf('email')}
          styles={styles}
          type="email"
          maxLength={254}
          placeholder="VD: nguyenvana@congty.vn"
          onChange={setField}
          onBlur={handleBlur}
        />
      </div>
    </section>
  );
}
