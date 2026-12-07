import FieldError from '../../../components/FieldError';
import { BriefcaseIcon, ChevronDownIcon } from './NhanVienIcons';
import useChucVuSelectOptions from '../hooks/useChucVuSelectOptions';

export default function ThemNhanVienRoleSection({
  formData,
  errors,
  touched,
  setField,
  handleBlur,
  styles,
  currentChucVu = null,
}) {
  const { options, placeholder } = useChucVuSelectOptions(currentChucVu);
  const showError = (name) => Boolean(touched[name] && errors[name]);

  return (
    <section aria-labelledby="section-role-auth">
      <div className={styles.sectionHeader}>
        <BriefcaseIcon className={styles.sectionIcon} size={22} />
        <h2 id="section-role-auth" className={styles.sectionTitle}>
          Chức vụ
        </h2>
      </div>

      <div className={styles.grid2Col}>
        <div className={styles.field}>
          <label htmlFor="field-chucVu" className={styles.label}>
            <span className={styles.labelRow}>
              <span>
                Chức vụ <span className={styles.requiredMark}>*</span>
              </span>
            </span>
            <span className={styles.selectWrapper}>
              <select
                id="field-chucVu"
                name="chucVu"
                className={`${styles.select} ${showError('chucVu') ? styles.selectError : ''}`}
                value={formData.chucVu}
                onChange={(e) => setField('chucVu', e.target.value)}
                onBlur={() => handleBlur('chucVu')}
                aria-invalid={showError('chucVu')}
                aria-describedby={showError('chucVu') ? 'error-chucVu' : undefined}
              >
                <option value="" disabled>
                  {placeholder}
                </option>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <span className={styles.selectArrow} aria-hidden="true">
                <ChevronDownIcon size={16} />
              </span>
            </span>
          </label>
          <FieldError id="error-chucVu" message={showError('chucVu') ? errors.chucVu : ''} />
        </div>
      </div>
    </section>
  );
}
