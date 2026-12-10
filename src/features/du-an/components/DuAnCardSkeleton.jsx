import skeletonStyles from '../../bat-dong-san/components/Skeleton.module.css';
import cardStyles from './DuAnCard.module.css';

export default function DuAnCardSkeleton() {
  return (
    <div className={cardStyles.card} aria-hidden="true">
      <div className={`${cardStyles.media} ${skeletonStyles.block}`} />
      <div className={cardStyles.body}>
        <div className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.short}`} />
        <div className={`${skeletonStyles.block} ${skeletonStyles.lineLg}`} />
        <div
          className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.medium}`}
        />
        <div
          className={`${skeletonStyles.block} ${skeletonStyles.line} ${skeletonStyles.medium}`}
        />
      </div>
    </div>
  );
}
