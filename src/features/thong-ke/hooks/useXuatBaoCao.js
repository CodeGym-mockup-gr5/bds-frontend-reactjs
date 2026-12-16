import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getChiTietGiaoDichThongKe } from '../../../api/thongKeApi';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import {
  chiTietSection,
  nhanVienSection,
  soSanhNamSection,
  tongQuanSection,
} from '../utils/baoCaoSections';
import { buildCsv, downloadCsv } from '../utils/thongKeCsv';
import { nhanVienQuery, soSanhNamQuery } from './thongKeQueries';

const EXPORT_PAGE_SIZE = 100;

async function fetchAllGiaoDich(params, page = 0, collected = []) {
  const response = await getChiTietGiaoDichThongKe({ ...params, page, size: EXPORT_PAGE_SIZE });
  const pageData = response?.data?.chiTietGiaoDich;
  const items = collected.concat(Array.isArray(pageData?.content) ? pageData.content : []);
  const totalPages = Number(pageData?.totalPages) || 0;
  return page + 1 < totalPages ? fetchAllGiaoDich(params, page + 1, items) : items;
}

export default function useXuatBaoCao({ nam, thang, tongQuan, namA, namB }) {
  const queryClient = useQueryClient();
  const { user, showToast } = useAuth();
  const userKey = user?.id ?? user?.tenDangNhap ?? null;
  const [isExporting, setIsExporting] = useState(false);

  const buildSection = async (muc) => {
    if (muc === 'tongQuan') {
      return tongQuanSection(nam, thang, tongQuan);
    }
    if (muc === 'soSanhNam') {
      const data = await queryClient.fetchQuery(soSanhNamQuery(userKey, namA, namB));
      return soSanhNamSection({ namA, namB, ...data });
    }
    if (muc === 'nhanVien') {
      const data = await queryClient.fetchQuery(nhanVienQuery(userKey, nam, thang));
      return nhanVienSection(nam, thang, Array.isArray(data?.items) ? data.items : []);
    }
    const params = thang === null ? { nam } : { nam, thang };
    return chiTietSection(nam, thang, await fetchAllGiaoDich(params));
  };

  const xuat = async (danhSachMuc) => {
    setIsExporting(true);
    try {
      const sections = await Promise.all(danhSachMuc.map(buildSection));
      const suffix = thang === null ? `${nam}` : `${nam}-${thang}`;
      downloadCsv(`bao-cao-thong-ke-${suffix}.csv`, buildCsv(sections));
      showToast('Xuất báo cáo thành công.', 'success');
      return true;
    } catch (error) {
      showToast(getErrorMessage(error, 'Không xuất được báo cáo. Vui lòng thử lại.'), 'error');
      return false;
    } finally {
      setIsExporting(false);
    }
  };

  return { xuat, isExporting };
}
