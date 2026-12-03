import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getChiTietBatDongSan } from '../../../api/batDongSanApi';
import { createGiaoDich, updateGiaoDich } from '../../../api/giaoDichApi';
import { getDanhSachNhanVien } from '../../../api/nhanVienApi';
import { getProfileNhanVien } from '../../../api/nhanVienProfileApi';
import useAuth from '../../../hooks/useAuth';
import { QUAN_LY_BDS_QUERY_KEY } from '../../bat-dong-san/constants/quanLyBatDongSan';
import { THONG_KE_QUERY_KEY } from '../../thong-ke/constants/thongKeOptions';
import {
  BDS_DA_CHON_QUERY_KEY,
  BDS_PICKER_QUERY_KEY,
  CHI_TIET_GIAO_DICH_QUERY_KEY,
  GIAO_DICH_QUERY_KEY,
  GOI_Y_QUERY_KEY,
} from '../constants/giaoDichOptions';
import { tinhLoiNhuan } from '../utils/giaoDichFormat';
import {
  SO_TIEN_MAX_DIGITS,
  chuanHoaTyLe,
  coTruongThieu,
  homNay,
  mapServerErrors,
  MSG_CHUA_NHAP_DU,
  validateGiaoDichForm,
} from '../utils/giaoDichValidation';

const MSG_THEM_THANH_CONG = 'Thêm giao dịch thành công';
const MSG_SUA_THANH_CONG = 'Cập nhật giao dịch thành công';
const MSG_LOI_MAC_DINH = 'Đã xảy ra lỗi, vui lòng thử lại.';
const NHAN_VIEN_PAGE_SIZE = 100;
const THANH_CONG = 'THANH_CONG';

function createEmptyForm() {
  return {
    nhanVienId: '',
    bds: null,
    khMua: null,
    soTien: '',
    ngayGd: homNay(),
    tyLeHoaHong: '',
    tinhTrang: 'DANG_XU_LY',
    moTa: '',
  };
}

// 1800000000.00 -> "1800000000"; the input shows the digits grouped.
function toSoTienDigits(value) {
  if (value === null || value === undefined) {
    return '';
  }
  return String(value).split('.')[0].replace(/\D/g, '');
}

// 1.50 -> "1,5", the way the user types a rate.
function toTyLeText(value) {
  const number = Number(value);
  return value === null || value === undefined || !Number.isFinite(number)
    ? ''
    : String(number).replace('.', ',');
}

/** Edit form starts from the transaction; the property and the seller keep the picker's shape. */
function createFormFrom(giaoDich) {
  const { batDongSan, benBan } = giaoDich;
  return {
    nhanVienId: '',
    bds: batDongSan
      ? {
          id: batDongSan.id,
          maBds: batDongSan.maBds,
          khachHangId: benBan?.id ?? null,
          maKh: benBan?.maKh ?? '',
          tenChuSoHuu: benBan?.hoTen ?? '',
        }
      : null,
    khMua: giaoDich.benMua,
    soTien: toSoTienDigits(giaoDich.soTien),
    ngayGd: giaoDich.ngayGd ?? '',
    tyLeHoaHong: toTyLeText(giaoDich.tyLeHoaHong),
    tinhTrang: giaoDich.tinhTrang ?? 'DANG_XU_LY',
    moTa: giaoDich.moTa ?? '',
  };
}

/**
 * Form shared by create (SRS 5.8.3) and edit (SRS 5.8.4). With giaoDich the form edits it and starts
 * from its current values; only the code cannot change. Edit is a PUT, so every field is sent each time.
 * An empty nhanVienId keeps the current staff member (edit) or means the signed-in one (create); only
 * Admin can pick someone else (A1). soTien keeps digits only; the input shows them grouped.
 */
export default function useGiaoDichForm({
  giaoDich = null,
  prefill = null,
  onSaved = undefined,
} = {}) {
  const isEdit = Boolean(giaoDich);
  const queryClient = useQueryClient();
  const { user, showToast } = useAuth();
  // prefill (create only) comes from a suggestion (SRS 5.8.5): property, seller and buyer chosen already.
  const [form, setForm] = useState(() =>
    isEdit ? createFormFrom(giaoDich) : { ...createEmptyForm(), ...prefill },
  );
  const [errors, setErrors] = useState({});
  const [bannerMessage, setBannerMessage] = useState('');

  const profileQuery = useQuery({
    queryKey: ['giao-dich-nhan-vien-hien-tai', user?.id],
    queryFn: getProfileNhanVien,
    enabled: Boolean(user?.id),
  });
  const profile = profileQuery.data?.data ?? null;
  const laAdmin = Boolean(profile?.laAdmin);

  const nhanVienQuery = useQuery({
    queryKey: ['giao-dich-chon-nhan-vien'],
    queryFn: () => getDanhSachNhanVien({ size: NHAN_VIEN_PAGE_SIZE, sort: 'maNv,asc' }),
    enabled: laAdmin,
  });
  const danhSachNhanVien = nhanVienQuery.data?.data?.content ?? [];

  // The picker only returns code and owner; the detail adds the address and the expected price.
  const bdsQuery = useQuery({
    queryKey: [BDS_DA_CHON_QUERY_KEY, form.bds?.id],
    queryFn: () => getChiTietBatDongSan(form.bds.id),
    enabled: Boolean(form.bds?.id),
  });
  // On edit the transaction already carries its property, used until (or if) the detail is not there.
  const bdsBanDau =
    isEdit && form.bds?.id && form.bds.id === giaoDich.batDongSan?.id ? giaoDich.batDongSan : null;
  const bdsChiTiet = bdsQuery.data?.data ?? bdsBanDau;

  const mutation = useMutation({
    mutationFn: (payload) =>
      isEdit ? updateGiaoDich(giaoDich.id, payload) : createGiaoDich(payload),
    onSuccess: (_response, payload) => {
      queryClient.invalidateQueries({ queryKey: [GIAO_DICH_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [CHI_TIET_GIAO_DICH_QUERY_KEY] });
      // A pair with a transaction in progress or done is no longer suggested (SRS 5.8.5).
      queryClient.invalidateQueries({ queryKey: [GOI_Y_QUERY_KEY] });
      // The picker caches its suggestions, so a property sold just now must not be offered again.
      queryClient.invalidateQueries({ queryKey: [BDS_PICKER_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [BDS_DA_CHON_QUERY_KEY] });
      if (payload.tinhTrang === THANH_CONG || giaoDich?.tinhTrang === THANH_CONG) {
        // E3, E4: the property becomes DA_BAN or CO_SAN again, and the statistics change.
        queryClient.invalidateQueries({ queryKey: [QUAN_LY_BDS_QUERY_KEY] });
        queryClient.invalidateQueries({ queryKey: ['batDongSan'] });
        queryClient.invalidateQueries({ queryKey: [THONG_KE_QUERY_KEY] });
      }
      showToast(isEdit ? MSG_SUA_THANH_CONG : MSG_THEM_THANH_CONG, 'success');
      onSaved?.();
    },
    onError: (error) => {
      const { fieldErrors, message } = mapServerErrors(error, MSG_LOI_MAC_DINH);
      setErrors(fieldErrors);
      setBannerMessage(message);
    },
  });

  const clearError = (name) => {
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  };

  const changeField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    clearError(name);
    if (name === 'bds') {
      clearError('khMua');
    }
  };

  const changeSoTien = (text) => {
    changeField('soTien', text.replace(/\D/g, '').slice(0, SO_TIEN_MAX_DIGITS));
  };

  const submit = () => {
    // Pressing Enter twice quickly must not send the request twice.
    if (mutation.isPending) {
      return;
    }
    const nextErrors = validateGiaoDichForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setBannerMessage(coTruongThieu(nextErrors) ? MSG_CHUA_NHAP_DU : '');
      return;
    }
    setBannerMessage('');
    mutation.mutate({
      // Empty keeps the current staff member on edit and means the signed-in one on create.
      nhanVienId: laAdmin && form.nhanVienId ? Number(form.nhanVienId) : null,
      moTa: form.moTa.trim() || null,
      khMuaId: form.khMua.id,
      khBanId: form.bds.khachHangId,
      maBds: form.bds.maBds,
      soTien: form.soTien,
      ngayGd: form.ngayGd,
      tyLeHoaHong: chuanHoaTyLe(form.tyLeHoaHong),
      tinhTrang: form.tinhTrang,
    });
  };

  return {
    isEdit,
    form,
    errors,
    bannerMessage,
    profile,
    laAdmin,
    danhSachNhanVien,
    bdsChiTiet,
    loiNhuan: tinhLoiNhuan(form.soTien, chuanHoaTyLe(form.tyLeHoaHong)),
    changeField,
    changeSoTien,
    submit,
    isSubmitting: mutation.isPending,
  };
}
