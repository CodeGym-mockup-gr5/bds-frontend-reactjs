import { CheckmarkSmallIcon, SolidWarningCircleIcon, UndoIcon } from './NhanVienIcons';
import ThemNhanVienInfoSection from './ThemNhanVienInfoSection';
import ThemNhanVienRoleSection from './ThemNhanVienRoleSection';
import useSuaNhanVienForm from '../hooks/useSuaNhanVienForm';
import styles from './SuaNhanVienForm.module.css';

export default function SuaNhanVienForm({ employee, onSuccess, onCancel }) {
  const {
    formData,
    errors,
    touched,
    isSubmitting,
    generalError,
    setField,
    handleBlur,
    submitForm,
  } = useSuaNhanVienForm({ employee, onSuccess, onCancel });

  return (
    <form className={styles.formCard} onSubmit={submitForm} noValidate>
      {generalError && (
        <div className={styles.generalAlert} role="alert">
          <SolidWarningCircleIcon size={16} />
          <span>{generalError}</span>
        </div>
      )}

      <ThemNhanVienInfoSection
        formData={formData}
        errors={errors}
        touched={touched}
        setField={setField}
        handleBlur={handleBlur}
        styles={styles}
        isEdit
      />

      <hr className={styles.separator} />

      <ThemNhanVienRoleSection
        formData={formData}
        errors={errors}
        touched={touched}
        setField={setField}
        handleBlur={handleBlur}
        styles={styles}
        currentChucVu={{ ma: employee?.chucVu, ten: employee?.tenChucVu }}
      />

      <hr className={styles.separator} />

      <div className={styles.footer}>
        <button
          type="button"
          className={styles.btnSecondary}
          onClick={onCancel}
          disabled={isSubmitting}
        >
          <UndoIcon size={16} />
          <span>Hủy</span>
        </button>

        <button type="submit" className={styles.btnPrimary} disabled={isSubmitting}>
          <CheckmarkSmallIcon size={16} />
          <span>{isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
        </button>
      </div>
    </form>
  );
}
