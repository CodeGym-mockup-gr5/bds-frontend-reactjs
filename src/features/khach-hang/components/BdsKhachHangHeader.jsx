import KhachHangSubpageHeader from './KhachHangSubpageHeader';

export default function BdsKhachHangHeader({
  khachHangId,
  khachHang,
  thongKe,
  isInitialLoading,
  onBack,
}) {
  const maKh = khachHang?.maKh || '';
  const hoTen = khachHang?.hoTen || '';
  const ownerDisplay = [maKh, hoTen].filter(Boolean).join(' · ') || 'Khách hàng';
  const subtitle = maKh
    ? `Theo dõi và tìm nhu cầu phù hợp cho bất động sản của ${maKh}.`
    : 'Theo dõi và tìm nhu cầu phù hợp cho bất động sản của khách hàng.';
  const statsText = `${thongKe.tatCa} tin đăng · ${thongKe.coSan} có sẵn · ${thongKe.daBan} đã bán`;

  return (
    <KhachHangSubpageHeader
      breadcrumbItems={[
        { label: 'Khách hàng', to: '/admin/khach-hang' },
        { label: ownerDisplay, to: `/admin/khach-hang/${khachHangId}`, highlight: true },
        { label: 'Bất động sản' },
      ]}
      title="Bất động sản của khách hàng"
      subtitle={subtitle}
      onBack={onBack}
      summaryAriaLabel="Thông tin khách hàng sở hữu"
      isInitialLoading={isInitialLoading}
      summaryColumns={[
        { label: 'Khách hàng sở hữu', value: ownerDisplay, highlight: true },
        { label: 'Bất động sản', value: statsText },
      ]}
    />
  );
}
