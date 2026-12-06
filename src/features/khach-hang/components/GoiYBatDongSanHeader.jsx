import {
  formatDienTichRange,
  formatKhoangGia,
  formatKhoangGiaDayDu,
  formatViTri,
} from '../../nhu-cau/utils/nhuCauFormat';
import { formatLoaiBds } from '../constants/batDongSanKhachHangConstants';
import KhachHangSubpageHeader from './KhachHangSubpageHeader';

function buildSummaryColumns(nhuCau, maNcDisplay) {
  const columns = [{ label: 'Mã nhu cầu', value: maNcDisplay, highlight: true }];
  if (!nhuCau) {
    return columns;
  }
  return [
    ...columns,
    { label: 'Loại BĐS', value: formatLoaiBds(nhuCau.loaiBds) },
    { label: 'Vị trí', value: formatViTri(nhuCau.viTri) || '—' },
    { label: 'Diện tích', value: formatDienTichRange(nhuCau.dienTichMin, nhuCau.dienTichMax) },
    {
      label: 'Khoảng giá',
      value: formatKhoangGia(nhuCau.giaMin, nhuCau.giaMax),
      title: formatKhoangGiaDayDu(nhuCau.giaMin, nhuCau.giaMax),
    },
  ];
}

export default function GoiYBatDongSanHeader({ khachHangId, nhuCauId, nhuCau, khachHang, onBack }) {
  const maNcDisplay = nhuCau?.maNc || `#${nhuCauId}`;
  const ownerDisplay = [khachHang?.maKh, khachHang?.hoTen].filter(Boolean).join(' · ');
  const nhuCauPath = `/admin/khach-hang/${khachHangId}/nhu-cau`;

  const breadcrumbItems = [
    { label: 'Khách hàng', to: '/admin/khach-hang' },
    ...(ownerDisplay
      ? [{ label: ownerDisplay, to: `/admin/khach-hang/${khachHangId}`, highlight: true }]
      : []),
    { label: 'Nhu cầu', to: nhuCauPath },
    { label: `Gợi ý BĐS · ${maNcDisplay}` },
  ];

  return (
    <KhachHangSubpageHeader
      breadcrumbItems={breadcrumbItems}
      title="Gợi ý bất động sản phù hợp"
      subtitle={`Danh sách bất động sản có sẵn phù hợp với nhu cầu ${maNcDisplay}.`}
      onBack={onBack}
      summaryAriaLabel="Thông tin nhu cầu"
      summaryColumns={buildSummaryColumns(nhuCau, maNcDisplay)}
    />
  );
}
