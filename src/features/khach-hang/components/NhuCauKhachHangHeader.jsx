import Icon from '../../../components/Icon';
import { formatNumber } from '../../../utils/format';
import KhachHangSubpageHeader from './KhachHangSubpageHeader';
import styles from './KhachHangSubpageHeader.module.css';

export default function NhuCauKhachHangHeader({
  khachHangId,
  khachHang,
  totalElements,
  isAdmin,
  isInitialLoading,
  onBack,
  onAdd = undefined,
}) {
  const maKh = khachHang?.maKh || '';
  const hoTen = khachHang?.hoTen || '';
  const ownerDisplay = [maKh, hoTen].filter(Boolean).join(' · ') || 'Khách hàng';
  const subtitle = maKh
    ? `Theo dõi danh sách nhu cầu mua bất động sản của ${maKh}.`
    : 'Theo dõi danh sách nhu cầu mua bất động sản của khách hàng.';
  const countUnit = isAdmin ? 'nhu cầu' : 'nhu cầu đã duyệt';
  const countText = `${formatNumber(totalElements) || '0'} ${countUnit}`;

  return (
    <KhachHangSubpageHeader
      breadcrumbItems={[
        { label: 'Khách hàng', to: '/admin/khach-hang' },
        { label: ownerDisplay, to: `/admin/khach-hang/${khachHangId}`, highlight: true },
        { label: 'Nhu cầu' },
      ]}
      title="Nhu cầu của khách hàng"
      subtitle={subtitle}
      onBack={onBack}
      actions={
        onAdd && (
          <button type="button" className={styles.primaryButton} onClick={onAdd}>
            <Icon name="plus" size={16} />
            <span>Thêm nhu cầu</span>
          </button>
        )
      }
      summaryAriaLabel="Thông tin nhu cầu khách hàng"
      isInitialLoading={isInitialLoading}
      summaryColumns={[
        { label: 'Khách hàng', value: ownerDisplay, highlight: true },
        { label: 'Nhu cầu', value: countText },
      ]}
    />
  );
}
