import { useId } from 'react';
import { getDanhSachBatDongSanQuanLy } from '../../../api/batDongSanApi';
import { getDanhSachKhachHang } from '../../../api/khachHangApi';
import Modal from '../../../components/Modal';
import { formatCurrency, groupThousands } from '../../../utils/format';
import { BDS_PICKER_QUERY_KEY, TINH_TRANG_GIAO_DICH } from '../constants/giaoDichOptions';
import useGiaoDichForm from '../hooks/useGiaoDichForm';
import { formatMaVaTen } from '../utils/giaoDichFormat';
import { homNay, MO_TA_MAX_LENGTH, SO_TIEN_MAX_DIGITS } from '../utils/giaoDichValidation';
import GiaoDichCombobox from './GiaoDichCombobox';
import styles from './GiaoDichFormModal.module.css';

const THANH_CONG = 'THANH_CONG';

const GOI_Y_SIZE = 10;

// SRS 5.8.3: only properties still for sale can be traded.
const timBatDongSan = (maBds) =>
  getDanhSachBatDongSanQuanLy({
    maBds,
    tinhTrang: ['CO_SAN'],
    size: GOI_Y_SIZE,
    sort: 'maBds,asc',
  }).then((response) => response?.data?.content ?? []);

const timBenMua = (keyword) =>
  getDanhSachKhachHang({ keyword, loaiKh: 'MUA', size: GOI_Y_SIZE }).then(
    (response) => response?.data?.content ?? [],
  );

function Field({
  id,
  label,
  required = false,
  hint = '',
  error = '',
  fullWidth = false,
  children,
}) {
  const className = fullWidth ? `${styles.field} ${styles.fullWidth}` : styles.field;
  return (
    <div className={className}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {/* Always rendered so aria-describedby on the control points to an existing element. */}
      <span
        id={`${id}-message`}
        className={error ? styles.error : styles.hint}
        role={error ? 'alert' : undefined}
      >
        {error || hint}
      </span>
    </div>
  );
}

/**
 * What saving the edit will do besides the fields themselves (SRS 5.8.4):
 * E3 the property sold by this transaction is for sale again when the transaction stops being
 * Thành công or moves to another property; E4 a newly sold property becomes Đã bán and the other
 * transactions in progress on it fail; E2 a staff member can no longer edit once it leaves Đang xử lý.
 */
function canhBaoKhiLuu({ giaoDich, form, laNhanVienThuong }) {
  const daThanhCong = giaoDich.tinhTrang === THANH_CONG;
  const thanhCongMoi = form.tinhTrang === THANH_CONG;
  const doiBds = Boolean(form.bds) && form.bds.id !== giaoDich.batDongSan?.id;
  const maBdsCu = giaoDich.batDongSan?.maBds;
  const maBdsMoi = form.bds?.maBds;
  const lines = [];

  if (daThanhCong && maBdsCu && (doiBds || !thanhCongMoi)) {
    lines.push(`BĐS ${maBdsCu} trở lại Có sẵn.`);
  }
  if (thanhCongMoi && maBdsMoi && (!daThanhCong || doiBds)) {
    lines.push(
      `BĐS ${maBdsMoi} chuyển sang Đã bán (Q06). Các giao dịch Đang xử lý khác của ${maBdsMoi} chuyển Thất bại.`,
    );
  }
  if (laNhanVienThuong && giaoDich.tinhTrang === 'DANG_XU_LY' && form.tinhTrang !== 'DANG_XU_LY') {
    lines.push('Sau khi lưu chỉ Admin sửa được.');
  }
  return lines;
}

function CanhBaoKhiLuu({ lines }) {
  if (!lines.length) {
    return null;
  }
  return (
    <div className={styles.warning} role="status">
      <p className={styles.warningTitle}>Lưu ý khi lưu</p>
      {lines.map((line) => (
        <p key={line} className={styles.warningText}>
          {line}
        </p>
      ))}
    </div>
  );
}

function GiaoDichForm({ formId, giaoDich, state }) {
  const baseId = useId();
  const fieldId = (name) => `${baseId}-${name}`;
  const {
    isEdit,
    form,
    errors,
    bannerMessage,
    profile,
    laAdmin,
    danhSachNhanVien,
    bdsChiTiet,
    loiNhuan,
    changeField,
    changeSoTien,
    submit,
  } = state;

  const benBan = form.bds
    ? { id: form.bds.khachHangId, maKh: form.bds.maKh, hoTen: form.bds.tenChuSoHuu }
    : null;
  const nhanVien = isEdit ? giaoDich.nhanVien : profile;
  const tenNhanVien = nhanVien ? formatMaVaTen(nhanVien.maNv, nhanVien.hoTen) : '';
  const bdsLabel = (bds) =>
    bdsChiTiet?.id === bds.id && bdsChiTiet.diaChi
      ? `${bds.maBds} · ${bdsChiTiet.diaChi}`
      : bds.maBds;
  const describe = (name) => `${fieldId(name)}-message`;

  const handleSubmit = (event) => {
    event.preventDefault();
    submit();
  };

  return (
    <form id={formId} className={styles.form} onSubmit={handleSubmit} noValidate>
      <p className={styles.required}>
        {isEdit
          ? 'Mã giao dịch không sửa được. Các trường có dấu * là bắt buộc'
          : 'Các trường có dấu * là bắt buộc'}
      </p>

      {bannerMessage && (
        <div className={styles.banner} role="alert">
          {bannerMessage}
        </div>
      )}

      <div className={styles.grid}>
        <Field id={fieldId('maGd')} label="Mã giao dịch">
          <input
            id={fieldId('maGd')}
            className={styles.control}
            value={isEdit ? giaoDich.maGd : ''}
            placeholder="Tự động tạo khi lưu (GD + số)"
            disabled
          />
        </Field>

        {laAdmin ? (
          <Field
            id={fieldId('nhanVien')}
            label="Nhân viên giao dịch"
            hint={
              isEdit
                ? 'Admin được giao giao dịch cho nhân viên khác'
                : 'Chỉ Admin được chọn nhân viên khác'
            }
            error={errors.nhanVien}
          >
            <select
              id={fieldId('nhanVien')}
              className={errors.nhanVien ? `${styles.control} ${styles.invalid}` : styles.control}
              value={form.nhanVienId}
              aria-describedby={describe('nhanVien')}
              onChange={(event) => changeField('nhanVienId', event.target.value)}
            >
              {/* Empty keeps the default: the current staff member (edit) or oneself (create). */}
              <option value="">{`${tenNhanVien || '-'} ${isEdit ? '(hiện tại)' : '(tôi)'}`}</option>
              {danhSachNhanVien
                .filter((nv) => nv.id !== nhanVien?.id)
                .map((nv) => (
                  <option key={nv.id} value={nv.id}>
                    {formatMaVaTen(nv.maNv, nv.hoTen)}
                  </option>
                ))}
            </select>
          </Field>
        ) : (
          <Field
            id={fieldId('nhanVien')}
            label="Nhân viên giao dịch"
            hint={isEdit ? '' : 'Tự lấy nhân viên đang đăng nhập'}
          >
            <input
              id={fieldId('nhanVien')}
              className={styles.control}
              value={tenNhanVien}
              disabled
            />
          </Field>
        )}

        {/* SRS 5.8.4: the property can be changed on edit too; the backend frees the old one (E3). */}
        <Field
          id={fieldId('bds')}
          label="Bất động sản"
          required
          fullWidth
          hint="Chỉ hiện BĐS đang Có sẵn. Tìm theo mã BĐS"
          error={errors.bds}
        >
          <GiaoDichCombobox
            id={fieldId('bds')}
            queryKey={BDS_PICKER_QUERY_KEY}
            value={form.bds}
            onChange={(bds) => changeField('bds', bds)}
            fetchOptions={timBatDongSan}
            getOptionLabel={bdsLabel}
            renderOption={(bds) => (
              <>
                <strong>{bds.maBds}</strong>
                {` · Chủ: ${formatMaVaTen(bds.maKh, bds.tenChuSoHuu)}`}
              </>
            )}
            placeholder="Nhập mã BĐS, ví dụ BDS303"
            invalid={Boolean(errors.bds)}
            describedBy={describe('bds')}
            emptyText="Không có BĐS đang Có sẵn khớp mã này"
          />
        </Field>

        <Field
          id={fieldId('khMua')}
          label="Bên mua"
          required
          hint="Tìm theo mã, tên hoặc SĐT khách hàng"
          error={errors.khMua}
        >
          <GiaoDichCombobox
            id={fieldId('khMua')}
            queryKey="giao-dich-tim-ben-mua"
            value={form.khMua}
            onChange={(khachHang) => changeField('khMua', khachHang)}
            fetchOptions={timBenMua}
            getOptionLabel={(kh) => formatMaVaTen(kh.maKh, kh.hoTen)}
            renderOption={(kh) => (
              <>
                <strong>{kh.maKh}</strong>
                {` · ${kh.hoTen}`}
                {kh.soDienThoai && (
                  <span className={styles.optionMeta}>{` · ${kh.soDienThoai}`}</span>
                )}
              </>
            )}
            placeholder="Nhập mã, tên hoặc SĐT"
            invalid={Boolean(errors.khMua)}
            describedBy={describe('khMua')}
            emptyText="Không có khách hàng mua phù hợp"
          />
        </Field>

        <Field id={fieldId('benBan')} label="Bên bán" hint="Tự điền theo chủ sở hữu BĐS">
          <input
            id={fieldId('benBan')}
            className={styles.control}
            value={benBan ? formatMaVaTen(benBan.maKh, benBan.hoTen) : ''}
            placeholder="Chọn BĐS trước"
            disabled
          />
        </Field>

        <Field
          id={fieldId('soTien')}
          label="Số tiền (VNĐ)"
          required
          hint={bdsChiTiet?.gia ? `Giá kỳ vọng của BĐS: ${formatCurrency(bdsChiTiet.gia)}` : ''}
          error={errors.soTien}
        >
          <input
            id={fieldId('soTien')}
            inputMode="numeric"
            className={errors.soTien ? `${styles.control} ${styles.invalid}` : styles.control}
            value={groupThousands(form.soTien)}
            maxLength={SO_TIEN_MAX_DIGITS + Math.floor((SO_TIEN_MAX_DIGITS - 1) / 3)}
            placeholder="Ví dụ 1.800.000.000"
            aria-invalid={Boolean(errors.soTien)}
            aria-describedby={describe('soTien')}
            onChange={(event) => changeSoTien(event.target.value)}
          />
        </Field>

        <Field id={fieldId('ngayGd')} label="Ngày giao dịch" required error={errors.ngayGd}>
          <input
            id={fieldId('ngayGd')}
            type="date"
            className={errors.ngayGd ? `${styles.control} ${styles.invalid}` : styles.control}
            value={form.ngayGd}
            max={homNay()}
            aria-invalid={Boolean(errors.ngayGd)}
            aria-describedby={describe('ngayGd')}
            onChange={(event) => changeField('ngayGd', event.target.value)}
          />
        </Field>

        <Field
          id={fieldId('tyLeHoaHong')}
          label="Tỷ lệ hoa hồng (%)"
          required
          hint="Từ 0 đến 100, tối đa 2 chữ số thập phân"
          error={errors.tyLeHoaHong}
        >
          <input
            id={fieldId('tyLeHoaHong')}
            inputMode="decimal"
            className={errors.tyLeHoaHong ? `${styles.control} ${styles.invalid}` : styles.control}
            value={form.tyLeHoaHong}
            maxLength={6}
            placeholder="Ví dụ 1,5"
            aria-invalid={Boolean(errors.tyLeHoaHong)}
            aria-describedby={describe('tyLeHoaHong')}
            onChange={(event) => changeField('tyLeHoaHong', event.target.value)}
          />
        </Field>

        <Field
          id={fieldId('tinhTrang')}
          label="Tình trạng"
          required
          hint="Đang xử lý / Thành công / Thất bại"
          error={errors.tinhTrang}
        >
          <select
            id={fieldId('tinhTrang')}
            className={styles.control}
            value={form.tinhTrang}
            aria-describedby={describe('tinhTrang')}
            onChange={(event) => changeField('tinhTrang', event.target.value)}
          >
            {Object.entries(TINH_TRANG_GIAO_DICH).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={fieldId('moTa')}
          label="Mô tả"
          fullWidth
          hint={`Không bắt buộc, tối đa ${MO_TA_MAX_LENGTH} ký tự`}
          error={errors.moTa}
        >
          <input
            id={fieldId('moTa')}
            className={errors.moTa ? `${styles.control} ${styles.invalid}` : styles.control}
            value={form.moTa}
            maxLength={MO_TA_MAX_LENGTH}
            aria-invalid={Boolean(errors.moTa)}
            aria-describedby={describe('moTa')}
            onChange={(event) => changeField('moTa', event.target.value)}
          />
        </Field>
      </div>

      {isEdit && (
        <CanhBaoKhiLuu
          lines={canhBaoKhiLuu({
            giaoDich,
            form,
            // Wait for the profile: until it loads nobody is known to be a plain staff member.
            laNhanVienThuong: Boolean(profile) && !laAdmin,
          })}
        />
      )}

      <div className={styles.profit} aria-live="polite">
        <p className={styles.profitTitle}>
          {`Lợi nhuận dự kiến: ${loiNhuan === null ? '-' : formatCurrency(loiNhuan)}`}
        </p>
        <p className={styles.profitNote}>
          Tự tính = Số tiền × Tỷ lệ hoa hồng. Chỉ cộng vào thống kê khi giao dịch Thành công.
        </p>
      </div>
    </form>
  );
}

function GiaoDichFormDialog({ giaoDich, prefill, onClose, onSaved }) {
  const formId = useId();
  const state = useGiaoDichForm({ giaoDich, prefill, onSaved });
  const { isEdit, isSubmitting } = state;
  const submitText = isEdit ? 'Cập nhật' : 'Tạo mới';

  return (
    <Modal
      isOpen
      onClose={isSubmitting ? undefined : onClose}
      closeOnBackdropClick={false}
      title={isEdit ? `Sửa giao dịch ${giaoDich.maGd}` : 'Thêm giao dịch'}
      maxWidth="880px"
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
            disabled={isSubmitting}
          >
            Hủy bỏ
          </button>
          <button
            type="submit"
            form={formId}
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Đang lưu...' : submitText}
          </button>
        </div>
      }
    >
      <GiaoDichForm formId={formId} giaoDich={giaoDich} state={state} />
    </Modal>
  );
}

/**
 * Create form (SRS 5.8.3) without giaoDich, edit form (SRS 5.8.4) with it. The dialog is mounted only
 * while open, so every opening starts from the empty form or from the current transaction.
 */
export default function GiaoDichFormModal({
  isOpen,
  giaoDich = null,
  prefill = null,
  onClose,
  onSaved,
}) {
  return isOpen ? (
    <GiaoDichFormDialog giaoDich={giaoDich} prefill={prefill} onClose={onClose} onSaved={onSaved} />
  ) : null;
}
