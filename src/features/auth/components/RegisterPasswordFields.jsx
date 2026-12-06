import { useState } from 'react';
import PasswordChecklist from './PasswordChecklist';
import RegisterField from './RegisterField';
import styles from './RegisterForm.module.css';

export default function RegisterPasswordFields({
  values,
  fieldErrors,
  disabled = false,
  showPassword,
  showConfirmPassword,
  onTogglePassword,
  onToggleConfirmPassword,
  onChange,
  onBlur,
}) {
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const hasPassword = values.matKhau !== '';
  const isChecklistVisible = hasPassword || (isPasswordFocused && !fieldErrors.matKhau);

  const handlePasswordBlur = (name, currentValue) => {
    setIsPasswordFocused(false);
    onBlur(name, currentValue);
  };

  return (
    <>
      <div className={styles.rowTwoCols}>
        <RegisterField
          name="matKhau"
          label="Mật khẩu"
          required
          autoComplete="new-password"
          placeholder="Tối thiểu 8 ký tự"
          value={values.matKhau}
          error={fieldErrors.matKhau}
          disabled={disabled}
          isPassword
          isPasswordVisible={showPassword}
          onTogglePassword={onTogglePassword}
          onChange={onChange}
          onFocus={() => setIsPasswordFocused(true)}
          onBlur={handlePasswordBlur}
        />
        <RegisterField
          name="xacNhanMatKhau"
          label="Xác nhận mật khẩu"
          required
          autoComplete="new-password"
          placeholder="Nhập lại mật khẩu"
          value={values.xacNhanMatKhau}
          error={fieldErrors.xacNhanMatKhau}
          disabled={disabled}
          isPassword
          isPasswordVisible={showConfirmPassword}
          onTogglePassword={onToggleConfirmPassword}
          onChange={onChange}
          onBlur={onBlur}
        />
      </div>

      {isChecklistVisible && <PasswordChecklist password={values.matKhau} />}
    </>
  );
}
