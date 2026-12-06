import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import styles from './KhachHangSubpageHeader.module.css';

function DefaultSummarySkeleton() {
  return (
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
  );
}

export default function KhachHangSubpageHeader({
  breadcrumbItems,
  title,
  subtitle,
  onBack,
  summaryAriaLabel,
  showSummary = true,
  isInitialLoading = false,
  summaryColumns = null,
  customSkeleton = null,
  actions = null,
  children = null,
}) {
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
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <div className={styles.headerActions}>
          <button type="button" className={styles.backButton} onClick={onBack}>
            <Icon name="chevronLeft" size={16} />
            <span>Trở về</span>
          </button>
          {actions}
        </div>
      </header>

      {showSummary && (
        <section className={styles.summaryCard} aria-label={summaryAriaLabel}>
          {isInitialLoading && (customSkeleton || <DefaultSummarySkeleton />)}

          {!isInitialLoading && Array.isArray(summaryColumns) && (
            <dl className={styles.summaryGrid}>
              {summaryColumns.map((column) => (
                <div key={column.label} className={styles.summaryItem}>
                  <dt className={styles.summaryLabel}>{column.label}</dt>
                  <dd
                    className={column.highlight ? styles.summaryOwner : styles.summaryValue}
                    title={column.title}
                  >
                    {column.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {!isInitialLoading && !Array.isArray(summaryColumns) && children}
        </section>
      )}
    </div>
  );
}
