import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import { formatNumber } from '../../../utils/format';
import styles from './BdsKhachHangHeader.module.css';

export default function NhuCauKhachHangHeader({
  khachHangId,
  khachHang,
  totalElements,
  isAdmin,
  isInitialLoading,
  onBack,
}) {
  const maKh = khachHang?.maKh || '';
  const hoTen = khachHang?.hoTen || '';
  const ownerDisplay = [maKh, hoTen].filter(Boolean).join(' · ') || 'Khách hàng';
  const subtitle = maKh
    ? `Theo dõi danh sách nhu cầu mua bất động sản của ${maKh}.`
    : 'Theo dõi danh sách nhu cầu mua bất động sản của khách hàng.';
  const countUnit = isAdmin ? 'nhu cầu' : 'nhu cầu đã duyệt';
  const countText = `${formatNumber(totalElements) || '0'} ${countUnit}`;

  const breadcrumbItems = [
    { label: 'Khách hàng', to: '/admin/khach-hang' },
    { label: ownerDisplay, to: `/admin/khach-hang/${khachHangId}`, highlight: true },
    { label: 'Nhu cầu', current: true },
  ];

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
              <li aria-current={item.current ? 'page' : undefined}>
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
          <h1 className={styles.title}>Nhu cầu của khách hàng</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <button type="button" className={styles.backButton} onClick={onBack}>
          <Icon name="chevronLeft" size={16} />
          <span>Trở về</span>
        </button>
      </header>

      <section className={styles.summaryCard} aria-label="Thông tin nhu cầu khách hàng">
        {isInitialLoading ? (
          <div className={styles.summarySkeleton} aria-hidden="true">
            <div className={styles.skeletonCol}>
              <span className={styles.skeletonLabel} />
              <span className={`${styles.skeletonValue} ${styles.skeletonWide}`} />
            </div>
            <div className={styles.skeletonCol}>
              <span className={styles.skeletonLabel} />
              <span className={`${styles.skeletonValue} ${styles.skeletonMedium}`} />
            </div>
          </div>
        ) : (
          <dl className={styles.summaryGrid}>
            <div className={styles.summaryItem}>
              <dt className={styles.summaryLabel}>Khách hàng</dt>
              <dd className={styles.summaryOwner}>{ownerDisplay}</dd>
            </div>

            <div className={styles.summaryItem}>
              <dt className={styles.summaryLabel}>Nhu cầu</dt>
              <dd className={styles.summaryValue}>{countText}</dd>
            </div>
          </dl>
        )}
      </section>
    </div>
  );
}
