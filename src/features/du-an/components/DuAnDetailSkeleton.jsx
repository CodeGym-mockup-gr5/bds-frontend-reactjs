import skeletonStyles from '../../bat-dong-san/components/Skeleton.module.css';
import pageStyles from '../pages/DuAnDetailPage.module.css';

const STAT_KEYS = ['s1', 's2', 's3'];
const LINE_KEYS = ['l1', 'l2', 'l3', 'l4'];

export default function DuAnDetailSkeleton() {
  return (
    <div className={pageStyles.contentStack} aria-busy="true" aria-label="Đang tải chi tiết dự án">
      <div className={pageStyles.card}>
        <div className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.short}`} />
        <div className={`${skeletonStyles.block} ${skeletonStyles.lineLg}`} />
        <div
          className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.medium}`}
        />
        <div className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.short}`} />
      </div>

      <div className={pageStyles.statsGrid}>
        {STAT_KEYS.map((key) => (
          <div key={key} className={pageStyles.statCard}>
            <div
              className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.short}`}
            />
            <div
              className={`${skeletonStyles.block} ${skeletonStyles.lineLg} ${skeletonStyles.medium}`}
            />
          </div>
        ))}
      </div>

      <div className={`${skeletonStyles.block} ${pageStyles.galleryPlaceholder}`} />

      <div className={pageStyles.card}>
        <div
          className={`${skeletonStyles.block} ${skeletonStyles.lineLg} ${skeletonStyles.short}`}
        />
        {LINE_KEYS.map((key) => (
          <div key={key} className={`${skeletonStyles.block} ${skeletonStyles.line}`} />
        ))}
      </div>
    </div>
  );
}
