import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import StatusBadge from '../../../components/StatusBadge';
import { formatArea, formatCurrency } from '../../../utils/format';
import { formatLoaiBds, formatViTriHuong } from '../constants/batDongSanKhachHangConstants';
import styles from './NhuCauPhuHopBdsHeader.module.css';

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

  const breadcrumbItems = [
    { label: 'Khách hàng', to: '/admin/khach-hang' },
    ...(ownerDisplay
      ? [{ label: ownerDisplay, to: `/admin/khach-hang/${khachHangId}`, highlight: true }]
      : []),
    { label: 'Bất động sản', to: listPath },
    { label: batDongSan?.maBds ? `Nhu cầu phù hợp · ${batDongSan.maBds}` : 'Nhu cầu phù hợp' },
  ];

  const locationMeta = formatViTriHuong(batDongSan?.viTri, batDongSan?.huong);

  return (
    <div className={styles.wrapper}>
      <nav aria-label="Đường dẫn trang">
        <ol className={styles.breadcrumbList}>
          {breadcrumbItems.map((item, index) => (
            <Fragment key={item.label}>
              {index > 0 && (
                <li className={styles.breadcrumbSeparator} aria-hidden="true">
                  /
                </li>
              )}
              <li aria-current={!item.to ? 'page' : undefined}>
                {item.to ? (
                  <Link
                    to={item.to}
                    className={
                      item.highlight
                        ? `${styles.breadcrumbLink} ${styles.breadcrumbHighlight}`
                        : styles.breadcrumbLink
                    }
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={styles.breadcrumbCurrent}>{item.label}</span>
                )}
              </li>
            </Fragment>
          ))}
        </ol>
      </nav>

      <header className={styles.header}>
        <div className={styles.headingGroup}>
          <h1 className={styles.title}>Nhu cầu phù hợp cho bất động sản</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <button type="button" className={styles.backButton} onClick={onBack}>
          <Icon name="chevronLeft" size={16} />
          <span>Trở về</span>
        </button>
      </header>

      {(isInitialLoading || batDongSan) && (
        <section className={styles.summaryCard} aria-label="Thông tin bất động sản">
          {isInitialLoading ? (
            <div className={styles.skeletonGrid} aria-hidden="true">
              <span className={`${styles.skeletonBar} ${styles.skWide}`} />
              <span className={`${styles.skeletonBar} ${styles.skMedium}`} />
              <span className={`${styles.skeletonBar} ${styles.skShort}`} />
            </div>
          ) : (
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

                <div className={`${styles.metaItem} ${styles.metaWide}`}>
                  <dt className={styles.metaLabel}>Địa chỉ / Vị trí / Hướng</dt>
                  <dd className={styles.metaValue}>
                    {[batDongSan.diaChi, locationMeta].filter(Boolean).join(' · ') || '—'}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
