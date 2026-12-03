import { Link } from 'react-router-dom';
import StatusBadge from '../../../components/StatusBadge';
import { formatArea, formatCurrency } from '../../../utils/format';
import { formatLoaiBds, formatViTriHuong } from '../constants/batDongSanKhachHangConstants';
import KhachHangSubpageHeader from './KhachHangSubpageHeader';
import styles from './NhuCauPhuHopBdsHeader.module.css';

function PropertySummarySkeleton() {
  return (
    <div className={styles.skeletonGrid} aria-hidden="true">
      <span className={`${styles.skeletonBar} ${styles.skWide}`} />
      <span className={`${styles.skeletonBar} ${styles.skMedium}`} />
      <span className={`${styles.skeletonBar} ${styles.skShort}`} />
    </div>
  );
}

export default function NhuCauPhuHopBdsHeader({
  khachHangId,
  batDongSan,
  isInitialLoading,
  onBack,
}) {
  const ownerDisplay = [batDongSan?.maKh, batDongSan?.tenChuSoHuu].filter(Boolean).join(' · ');
  const listPath = `/admin/khach-hang/${khachHangId}/bat-dong-san`;
  const subtitle = batDongSan?.maBds
    ? `Danh sách nhu cầu mua phù hợp với ${batDongSan.maBds}.`
    : 'Danh sách nhu cầu mua phù hợp theo loại, diện tích, ngân sách và vị trí của bất động sản.';
  const locationMeta = formatViTriHuong(batDongSan?.viTri, batDongSan?.huong);

  const breadcrumbItems = [
    { label: 'Khách hàng', to: '/admin/khach-hang' },
    ...(ownerDisplay
      ? [{ label: ownerDisplay, to: `/admin/khach-hang/${khachHangId}`, highlight: true }]
      : []),
    { label: 'Bất động sản', to: listPath },
    { label: batDongSan?.maBds ? `Nhu cầu phù hợp · ${batDongSan.maBds}` : 'Nhu cầu phù hợp' },
  ];

  return (
    <KhachHangSubpageHeader
      breadcrumbItems={breadcrumbItems}
      title="Nhu cầu phù hợp cho bất động sản"
      subtitle={subtitle}
      onBack={onBack}
      summaryAriaLabel="Thông tin bất động sản"
      showSummary={Boolean(isInitialLoading || batDongSan)}
      isInitialLoading={isInitialLoading}
      customSkeleton={<PropertySummarySkeleton />}
    >
      {batDongSan && (
        <div className={styles.summaryBody}>
          <div className={styles.summaryTop}>
            <div className={styles.codeGroup}>
              <Link to={`/bat-dong-san/${batDongSan.id}`} className={styles.bdsCodeLink}>
                {batDongSan.maBds}
              </Link>
              <StatusBadge tinhTrang={batDongSan.tinhTrang} className={styles.statusBadge} />
            </div>
            <span className={styles.price}>{formatCurrency(batDongSan.gia) || '—'}</span>
          </div>

          <dl className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Chủ sở hữu</dt>
              <dd className={styles.metaValue}>{ownerDisplay || '—'}</dd>
            </div>

            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Loại BĐS &amp; Diện tích</dt>
              <dd className={styles.metaValue}>
                {[formatLoaiBds(batDongSan.loaiBds), formatArea(batDongSan.dienTich)]
                  .filter(Boolean)
                  .join(' · ')}
              </dd>
            </div>

            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Địa chỉ / Vị trí / Hướng</dt>
              <dd className={styles.metaValue}>
                {[batDongSan.diaChi, locationMeta].filter(Boolean).join(' · ') || '—'}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </KhachHangSubpageHeader>
  );
}
