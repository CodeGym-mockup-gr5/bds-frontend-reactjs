import { LockedCodeField } from '../../nhan-vien/components/ProfileExtraFields';
import ProfileTextField from '../../nhan-vien/components/ProfileTextField';
import styles from '../../nhan-vien/components/SuaThongTinCaNhanForm.module.css';

function formatLoaiKhachHang(profile) {
  const roles = [];
  if (profile?.laKhMua) roles.push('Khách mua');
  if (profile?.laKhBan) roles.push('Khách bán');
  return roles.length > 0 ? roles.join(' & ') : 'Khách hàng';
}

function formatTrangThaiDangTin(profile) {
  if (profile?.trangThaiDuyet === 'TU_CHOI') return 'Bị từ chối';
  if (profile?.trangThaiDuyet === 'CHO_DUYET') return 'Chờ duyệt';
  if (profile?.laKhBan) return 'Đã duyệt';
  return 'Chưa đăng ký bán';
}

export default function KhachHangProfileFields({
  profile,
  canEditIdentity = false,
  isCccdRequired = false,
  soCccdValue,
  soCccdError,
  disabled,
  onChange,
  onBlur,
}) {
  return (
    <>
      {canEditIdentity ? (
        <ProfileTextField
          label="Số CCCD"
          name="soCccd"
          placeholder={
            isCccdRequired
              ? 'Nhập 12 chữ số CCCD chính xác để gửi duyệt lại'
              : 'Nhập 12 chữ số CCCD (không bắt buộc với khách chỉ mua)'
          }
          value={soCccdValue}
          required={isCccdRequired}
          disabled={disabled}
          error={soCccdError}
          onChange={onChange}
          onBlur={onBlur}
        />
      ) : (
        <LockedCodeField
          label="Số CCCD"
          value={profile?.soCccd || ''}
          hint="Đã khóa trong khi chờ duyệt hoặc sau khi được duyệt (liên hệ quản lý nếu cần sửa)"
        />
      )}

      <div className={styles.twoColGrid}>
        <LockedCodeField
          label="Vai trò khách hàng"
          value={formatLoaiKhachHang(profile)}
          hint="Vai trò được hệ thống ghi nhận"
        />
        <LockedCodeField
          label="Trạng thái duyệt đăng tin"
          value={formatTrangThaiDangTin(profile)}
          hint="Do Quản trị viên phê duyệt"
        />
      </div>
    </>
  );
}
