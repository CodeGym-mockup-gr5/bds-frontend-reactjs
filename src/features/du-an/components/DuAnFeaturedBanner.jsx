import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ImageIcon,
  PinIcon,
} from '../../../components/Icons';
import resolveAssetUrl from '../../../utils/url';
import { ErrorBanner } from '../../bat-dong-san/components/ListState';
import skeletonStyles from '../../bat-dong-san/components/Skeleton.module.css';
import { LOAI_HINH_OPTIONS, getOptionLabel } from '../constants/duAnOptions';
import useDuAnNoiBat from '../hooks/useDuAnNoiBat';
import { GIA_DANG_CAP_NHAT, formatKhoangGiaDuAn } from '../utils/duAnFormat';
import DuAnStatusBadge from './DuAnStatusBadge';
import styles from './DuAnFeaturedBanner.module.css';

function BannerImage({ src, alt }) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={styles.noImage}>
        <ImageIcon size={36} />
        <span>Chưa có ảnh</span>
      </div>
    );
  }

  return <img className={styles.image} src={src} alt={alt} onError={() => setHasError(true)} />;
}

export default function DuAnFeaturedBanner() {
  const { items, isLoading, isError, refetch } = useDuAnNoiBat();
  const [activeIndex, setActiveIndex] = useState(0);

  if (isLoading) {
    return (
      <div className={styles.banner} aria-busy="true" aria-label="Đang tải dự án nổi bật">
        <div className={`${styles.media} ${skeletonStyles.block}`} />
        <div className={styles.content}>
          <div
            className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.short}`}
          />
          <div className={`${skeletonStyles.block} ${skeletonStyles.lineLg}`} />
          <div
            className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.medium}`}
          />
          <div
            className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.short}`}
          />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorBanner
        title="Không tải được dự án nổi bật"
        message="Đã có lỗi kết nối hoặc máy chủ. Vui lòng thử lại."
        actionLabel="Thử lại"
        onAction={() => refetch()}
      />
    );
  }

  if (!items.length) {
    return null;
  }

  const index = activeIndex % items.length;
  const current = items[index];
  const hasMany = items.length > 1;
  const loaiHinhLabel = getOptionLabel(LOAI_HINH_OPTIONS, current.loaiHinh);
  const imageUrl = resolveAssetUrl(current.anhDaiDien);
  const giaText = formatKhoangGiaDuAn(current.giaMin, current.giaMax);
  const hasPrice = giaText !== GIA_DANG_CAP_NHAT;

  const goTo = (nextIndex) => {
    setActiveIndex((nextIndex + items.length) % items.length);
  };

  return (
    <section className={styles.banner} aria-label="Dự án nổi bật">
      <div className={styles.media}>
        <BannerImage key={imageUrl} src={imageUrl} alt={current.ten || 'Dự án nổi bật'} />
        <DuAnStatusBadge tinhTrang={current.tinhTrang} className={styles.badge} />
        {current.namBanGiao && (
          <span className={styles.handover}>Bàn giao {current.namBanGiao}</span>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.tags}>
            <span className={styles.featuredTag}>Dự án nổi bật</span>
            {loaiHinhLabel && <span className={styles.typeTag}>{loaiHinhLabel}</span>}
          </div>
          {hasMany && (
            <span className={styles.counter} aria-live="polite">
              {index + 1} / {items.length}
            </span>
          )}
        </div>

        <h2 className={styles.title}>{current.ten}</h2>

        <p className={hasPrice ? styles.price : styles.priceEmpty}>{giaText}</p>

        {current.diaChi && (
          <p className={styles.address}>
            <PinIcon size={16} className={styles.pin} />
            <span>{current.diaChi}</span>
          </p>
        )}

        <div className={styles.footer}>
          <Link to={`/du-an/${current.id}`} className={styles.ctaButton}>
            Chi tiết dự án
            <ArrowUpRightIcon size={16} />
          </Link>

          {hasMany && (
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.navButton}
                onClick={() => goTo(index - 1)}
                aria-label="Dự án nổi bật trước"
              >
                <ChevronLeftIcon size={20} />
              </button>
              <button
                type="button"
                className={styles.navButton}
                onClick={() => goTo(index + 1)}
                aria-label="Dự án nổi bật sau"
              >
                <ChevronRightIcon size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
