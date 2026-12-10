import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VI_TRI_OPTIONS } from '../../bat-dong-san/constants/batDongSanOptions';
import {
  DU_AN_PAGE_SIZE,
  LOAI_HINH_OPTIONS,
  TINH_TRANG_DU_AN_OPTIONS,
  TU_KHOA_MAX_LENGTH,
} from '../constants/duAnOptions';

function pickEnum(value, options) {
  return options.some((option) => option.value === value) ? value : '';
}

function pickPage(value) {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

function compact(values) {
  return Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== '' && value !== undefined),
  );
}

export default function useDuAnFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(
    () => ({
      tuKhoa: (searchParams.get('tuKhoa') || '').trim().slice(0, TU_KHOA_MAX_LENGTH),
      loaiHinh: pickEnum(searchParams.get('loaiHinh'), LOAI_HINH_OPTIONS),
      tinhTrang: pickEnum(searchParams.get('tinhTrang'), TINH_TRANG_DU_AN_OPTIONS),
      viTri: pickEnum(searchParams.get('viTri'), VI_TRI_OPTIONS),
    }),
    [searchParams],
  );

  const page = pickPage(searchParams.get('page'));

  const apiParams = useMemo(
    () => ({
      ...compact(filters),
      page: page - 1,
      size: DU_AN_PAGE_SIZE,
    }),
    [filters, page],
  );

  const writeParams = useCallback(
    (next) => {
      setSearchParams(compact(next));
    },
    [setSearchParams],
  );

  const selectLoaiHinh = useCallback(
    (loaiHinh) => writeParams({ ...filters, loaiHinh }),
    [writeParams, filters],
  );

  const selectTinhTrang = useCallback(
    (tinhTrang) => writeParams({ ...filters, tinhTrang }),
    [writeParams, filters],
  );

  const selectViTri = useCallback(
    (viTri) => writeParams({ ...filters, viTri }),
    [writeParams, filters],
  );

  const applySearch = useCallback(
    (tuKhoa) => writeParams({ ...filters, tuKhoa: tuKhoa.trim().slice(0, TU_KHOA_MAX_LENGTH) }),
    [writeParams, filters],
  );

  const resetFilters = useCallback(() => writeParams({}), [writeParams]);

  const goToPage = useCallback(
    (nextPage) => {
      writeParams({ ...filters, page: nextPage > 1 ? String(nextPage) : '' });
    },
    [writeParams, filters],
  );

  return {
    filters,
    page,
    apiParams,
    hasActiveFilters: Object.keys(compact(filters)).length > 0,
    selectLoaiHinh,
    selectTinhTrang,
    selectViTri,
    applySearch,
    resetFilters,
    goToPage,
  };
}
