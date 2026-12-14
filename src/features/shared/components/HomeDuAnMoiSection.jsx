import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '../../../components/Icons';
import { ErrorBanner } from '../../bat-dong-san/components/ListState';
import DuAnCard from '../../du-an/components/DuAnCard';
import DuAnCardSkeleton from '../../du-an/components/DuAnCardSkeleton';
import useDuAnList from '../../du-an/hooks/useDuAnList';
import styles from './HomeBdsMoiDangSection.module.css';

const DU_AN_LIMIT = 4;
const DU_AN_PARAMS = { page: 0, size: DU_AN_LIMIT };
const SKELETON_KEYS = Array.from({ length: DU_AN_LIMIT }, (_, index) => `sk-${index + 1}`);

function HomeDuAnMoiBody() {
  const { items, isLoading, isError, isFetching, refetch } = useDuAnList(DU_AN_PARAMS);

  if (isLoading) {
    return (
      <div className={styles.grid} role="status" aria-label="Đang tải dự án mới" aria-busy="true">
        {SKELETON_KEYS.map((key) => (
          <DuAnCardSkeleton key={key} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorBanner
        title="Không thể tải dự án mới"
        message="Đã có lỗi khi tải dữ liệu. Vui lòng thử lại."
        actionLabel={isFetching ? 'Đang tải...' : 'Thử lại'}
        onAction={isFetching ? undefined : () => refetch()}
      />
    );
  }

  if (items.length === 0) {
    return <p className={styles.empty}>Chưa có dự án nào.</p>;
  }

  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <DuAnCard key={item.id} duAn={item} />
      ))}
    </div>
  );
}

export default function HomeDuAnMoiSection() {
  return (
    <section className={styles.section} aria-labelledby="home-du-an-moi-title">
      <div className={styles.header}>
        <h2 id="home-du-an-moi-title" className={styles.heading}>
          Dự án mới
        </h2>
        <Link to="/du-an" className={styles.viewAll}>
          Xem tất cả
          <ChevronRightIcon size={16} />
        </Link>
      </div>
      <HomeDuAnMoiBody />
    </section>
  );
}
