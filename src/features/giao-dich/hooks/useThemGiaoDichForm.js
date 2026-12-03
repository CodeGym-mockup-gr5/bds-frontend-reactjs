import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getChiTietBatDongSan } from '../../../api/batDongSanApi';
import { createGiaoDich } from '../../../api/giaoDichApi';
import { getDanhSachNhanVien } from '../../../api/nhanVienApi';
import { getProfileNhanVien } from '../../../api/nhanVienProfileApi';
import useAuth from '../../../hooks/useAuth';
import { QUAN_LY_BDS_QUERY_KEY } from '../../bat-dong-san/constants/quanLyBatDongSan';
import { THONG_KE_QUERY_KEY } from '../../thong-ke/constants/thongKeOptions';
import {
  BDS_DA_CHON_QUERY_KEY,
  BDS_PICKER_QUERY_KEY,
  GIAO_DICH_QUERY_KEY,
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
const MSG_LOI_MAC_DINH = 'Đã xảy ra lỗi, vui lòng thử lại.';
const NHAN_VIEN_PAGE_SIZE = 100;

function createInitialForm() {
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

/** Create form state (SRS 5.8.3). soTien keeps digits only; the input shows them grouped. */
export default function useThemGiaoDichForm({ onCreated = undefined } = {}) {
  const queryClient = useQueryClient();
  const { user, showToast } = useAuth();
  const [form, setForm] = useState(createInitialForm);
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
  const bdsChiTiet = bdsQuery.data?.data ?? null;

  const mutation = useMutation({
    mutationFn: (payload) => createGiaoDich(payload),
    onSuccess: (_response, payload) => {
      queryClient.invalidateQueries({ queryKey: [GIAO_DICH_QUERY_KEY] });
      // The picker caches its suggestions, so a property sold just now must not be offered again.
      queryClient.invalidateQueries({ queryKey: [BDS_PICKER_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [BDS_DA_CHON_QUERY_KEY] });
      if (payload.tinhTrang === 'THANH_CONG') {
        // E4: the property becomes DA_BAN and the sale counts in the statistics.
        queryClient.invalidateQueries({ queryKey: [QUAN_LY_BDS_QUERY_KEY] });
        queryClient.invalidateQueries({ queryKey: ['batDongSan'] });
        queryClient.invalidateQueries({ queryKey: [THONG_KE_QUERY_KEY] });
      }
      showToast(MSG_THEM_THANH_CONG, 'success');
      onCreated?.();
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
    // Pressing Enter twice quickly must not send the create request twice.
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
