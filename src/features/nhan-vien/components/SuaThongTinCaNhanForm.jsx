import Modal from '../../../components/Modal';
import KhachHangProfileFields from '../../khach-hang/components/KhachHangProfileFields';
import useSuaThongTinForm from '../hooks/useSuaThongTinForm';
import { formatChucVu } from '../constants/chucVu';
import { AlertTriangleIcon, CheckIcon, WarningCircleIcon } from './ProfileIcons';
import { GenderRadioField, LockedCodeField } from './ProfileExtraFields';
import ProfileTextField from './ProfileTextField';
import styles from './SuaThongTinCaNhanForm.module.css';

export default function SuaThongTinCaNhanForm({
  profile,
  isKhachHang = false,
  isSubmitting = false,
  onSubmitProfile,
  onResubmitSeller = null,
  onShowToast = null,
}) {
  const {
    values,
    errors,
    errorCount,
    serverError,
    canEditHoTen,
    canEditIdentity,
    isRejectedSeller,
    isResubmitConfirmOpen,
    handleChange,
    handleBlur,
    handleReset,
    handleSubmit,
    closeResubmitConfirm,
    confirmResubmit,
  } = useSuaThongTinForm({
    profile,
    isKhachHang,
    onSubmitProfile,
    onResubmitSeller,
    onShowToast,
  });

  const hasErrors = errorCount > 0;
  const isPendingSeller = Boolean(
    isKhachHang && profile?.laKhBan && profile?.trangThaiDuyet === 'CHO_DUYET',
  );
  const submitLabel = isRejectedSeller ? 'Lưu & gửi duyệt lại' : 'Lưu thông tin';

  return (
    <>
      {isRejectedSeller && (
        <div className={styles.rejectionBanner} role="alert">
          <WarningCircleIcon className={styles.bannerIcon} />
          <div className={styles.statusBannerBody}>
            <p className={styles.statusBannerTitle}>Yêu cầu đăng tin bán bị từ chối</p>
            {profile?.lyDoTuChoi && (
              <p className={styles.statusBannerDesc}>{`Lý do: ${profile.lyDoTuChoi}`}</p>
            )}
            <p className={styles.statusBannerHint}>
              Vui lòng kiểm tra và chỉnh sửa lại Họ tên, Số điện thoại, Email hoặc Số CCCD bên dưới,
              sau đó bấm &quot;Lưu &amp; gửi duyệt lại&quot;.
            </p>
          </div>
        </div>
      )}

      {isPendingSeller && (
        <div className={styles.pendingBanner} role="status">
          <AlertTriangleIcon className={styles.pendingBannerIcon} />
          <div className={styles.statusBannerBody}>
            <p className={styles.statusBannerTitle}>
              Hồ sơ đăng tin bán đang chờ Quản trị viên duyệt
            </p>
            <p className={styles.statusBannerDesc}>
              Họ và tên, Số điện thoại, Email và Số CCCD tạm thời bị khóa để Quản trị viên đối chiếu
              thông tin.
            </p>
          </div>
        </div>
      )}

      {(hasErrors || serverError) && (
        <div className={styles.errorBanner} role="alert">
          <div className={styles.errorBannerContent}>
            <WarningCircleIcon className={styles.bannerIcon} />
            <span>
              {serverError ||
                'Xin mời kiểm tra lại các trường thông tin có viền đỏ bên dưới trước khi lưu.'}
            </span>
          </div>
          {hasErrors && (
            <span className={styles.errorSummaryBadge}>
              <AlertTriangleIcon className={styles.badgeIcon} />
              <span>{`Có ${errorCount} trường cần sửa`}</span>
            </span>
          )}
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <LockedCodeField
          label={isKhachHang ? 'Mã khách hàng' : 'Mã nhân viên'}
          value={isKhachHang ? profile?.maKh || '' : profile?.maNv || ''}
          hint={
            isKhachHang
              ? 'Mã khách hàng do hệ thống cấp và không thể thay đổi'
              : 'Mã định danh nội bộ không thể thay đổi'
          }
        />

        {canEditHoTen ? (
          <ProfileTextField
            label="Họ và tên"
            name="hoTen"
            value={values.hoTen}
            required
            disabled={isSubmitting}
            error={errors.hoTen}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ) : (
          <LockedCodeField
            label="Họ và tên"
            value={profile?.hoTen || ''}
            hint="Đã khóa trong khi chờ duyệt hoặc sau khi được duyệt (liên hệ quản lý nếu cần sửa)"
          />
        )}

        <div className={styles.twoColGrid}>
          <ProfileTextField
            label="Ngày sinh"
            name="ngaySinh"
            type="date"
            value={values.ngaySinh}
            required={!isKhachHang}
            disabled={isSubmitting}
            error={errors.ngaySinh}
            showErrorIcon={false}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <GenderRadioField
            value={values.gioiTinh}
            error={errors.gioiTinh}
            required={!isKhachHang}
            disabled={isSubmitting}
            onChange={handleChange}
          />
        </div>

        <ProfileTextField
          label="Địa chỉ"
          name="diaChi"
          placeholder="Nhập địa chỉ thường trú/liên hệ"
          value={values.diaChi}
          required={!isKhachHang}
          disabled={isSubmitting}
          error={errors.diaChi}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <div className={styles.twoColGrid}>
          {canEditIdentity ? (
            <>
              <ProfileTextField
                label="Số điện thoại"
                name="soDienThoai"
                type="tel"
                value={values.soDienThoai}
                required
                disabled={isSubmitting}
                error={errors.soDienThoai}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              <ProfileTextField
                label="Email"
                name="email"
                type="email"
                value={values.email}
                required
                disabled={isSubmitting}
                error={errors.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </>
          ) : (
            <>
              <LockedCodeField
                label="Số điện thoại"
                value={profile?.soDienThoai || ''}
                hint={
                  isKhachHang
                    ? 'Đã khóa trong khi chờ duyệt hoặc sau khi được duyệt (liên hệ quản lý nếu cần sửa)'
                    : 'Liên hệ quản lý để thay đổi'
                }
              />

              <LockedCodeField
                label="Email"
                value={profile?.email || ''}
                hint={
                  isKhachHang
                    ? 'Đã khóa trong khi chờ duyệt hoặc sau khi được duyệt (liên hệ quản lý nếu cần sửa)'
                    : 'Liên hệ quản lý để thay đổi'
                }
              />
            </>
          )}
        </div>

        {isKhachHang ? (
          <KhachHangProfileFields
            profile={profile}
            canEditIdentity={canEditIdentity}
            isCccdRequired={isRejectedSeller}
            soCccdValue={values.soCccd}
            soCccdError={errors.soCccd}
            disabled={isSubmitting}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ) : (
          <LockedCodeField
            label="Chức vụ"
            value={formatChucVu(profile?.chucVu, profile?.laAdmin)}
            hint="Chức vụ do Quản trị viên quản lý"
          />
        )}

        <div className={styles.formFooter}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Hủy
          </button>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting || hasErrors}
          >
            {isSubmitting ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <CheckIcon className={styles.btnCheckIcon} />
            )}
            <span>{isSubmitting ? 'Đang lưu...' : submitLabel}</span>
          </button>
        </div>
      </form>

      <Modal
        isOpen={isResubmitConfirmOpen}
        onClose={isSubmitting ? undefined : closeResubmitConfirm}
        closeOnBackdropClick={false}
        title="Xác nhận lưu và gửi duyệt lại"
        footer={
          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={closeResubmitConfirm}
              disabled={isSubmitting}
            >
              Kiểm tra lại
            </button>
            <button
              type="button"
              className={styles.submitButton}
              onClick={confirmResubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className={styles.spinner} aria-hidden="true" />
              ) : (
                <CheckIcon className={styles.btnCheckIcon} />
              )}
              <span>{isSubmitting ? 'Đang gửi...' : 'Xác nhận gửi duyệt lại'}</span>
            </button>
          </div>
        }
      >
        <div className={styles.modalBody}>
          <p className={styles.modalMessage}>
            Sau khi xác nhận, thông tin cá nhân của bạn sẽ được lưu và chuyển sang trạng thái{' '}
            <strong>Chờ duyệt</strong> để Quản trị viên kiểm tra lại như ban đầu.
          </p>
          <p className={styles.modalWarning}>
            Các trường <strong>Họ và tên, Số điện thoại, Email và Số CCCD</strong> sẽ tạm thời bị
            khóa cho đến khi có kết quả duyệt.
          </p>
        </div>
      </Modal>
    </>
  );
}
