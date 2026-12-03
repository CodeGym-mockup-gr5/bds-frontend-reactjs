import { LockedCodeField } from '../../nhan-vien/components/ProfileExtraFields';
import ProfileTextField from '../../nhan-vien/components/ProfileTextField';
import styles from '../../nhan-vien/components/SuaThongTinCaNhanForm.module.css';
import useGuiLaiYeuCauDangTin from '../hooks/useGuiLaiYeuCauDangTin';
import DangTinBanStatus from './DangTinBanStatus';

const LOCKED_HINT = 'Liên hệ quản lý để thay đổi';

function formatLoaiKhachHang(profile) {
  const roles = [];
  if (profile?.laKhMua) roles.push('Khách mua');
  if (profile?.laKhBan) roles.push('Khách bán');
  return roles.length > 0 ? roles.join(' & ') : 'Khách hàng';
}

function DinhDanhField({ canEdit, label, name, profile, form, required, placeholder, type }) {
  if (!canEdit) {
    return <LockedCodeField label={label} value={profile?.[name] || ''} hint={LOCKED_HINT} />;
  }
  return (
    <ProfileTextField
      label={label}
      name={name}
      type={type}
      placeholder={placeholder}
      value={form.values[name]}
      required={required}
      disabled={form.disabled}
      error={form.errors[name]}
      inputRef={form.registerFieldRef(name)}
      onChange={form.onChange}
      onBlur={form.onBlur}
    />
  );
}

export default function KhachHangProfileFields({
  profile,
  canEditDinhDanh = false,
  isKhBan = false,
  isDirty = false,
  values,
  errors,
  disabled,
  registerFieldRef,
  onChange,
  onBlur,
  onCccdError,
}) {
  const { guiLai, isPending } = useGuiLaiYeuCauDangTin({ onCccdError });
  const form = { values, errors, disabled, registerFieldRef, onChange, onBlur };

  return (
    <>
      <div className={styles.twoColGrid}>
        <DinhDanhField
          canEdit={canEditDinhDanh}
          profile={profile}
          form={form}
          label="Số điện thoại"
          name="soDienThoai"
          type="tel"
          placeholder="VD: 0905123456"
          required
        />
        <DinhDanhField
          canEdit={canEditDinhDanh}
          profile={profile}
          form={form}
          label="Email"
          name="email"
          type="email"
          placeholder="VD: nguyenvanan@gmail.com"
          required
        />
      </div>

      <DinhDanhField
        canEdit={canEditDinhDanh}
        profile={profile}
        form={form}
        label="Số CCCD"
        name="soCccd"
        placeholder="Nhập 12 chữ số CCCD"
        required={isKhBan}
      />

      <LockedCodeField
        label="Vai trò khách hàng"
        value={formatLoaiKhachHang(profile)}
        hint="Vai trò được hệ thống ghi nhận"
      />

      <DangTinBanStatus
        profile={profile}
        isPending={isPending}
        hasUnsavedChanges={isDirty}
        disabled={disabled}
        onGuiLai={guiLai}
      />
    </>
  );
}
