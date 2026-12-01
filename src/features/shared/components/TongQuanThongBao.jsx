import { Link } from 'react-router-dom';
import Icon from '../../../components/Icon';
import { formatDate } from '../../../utils/format';
import useThongBaoMoiNhat from '../../thong-bao/hooks/useThongBaoMoiNhat';
import toPlainText from '../../thong-bao/utils/thongBaoText';
import styles from './TongQuanThongBao.module.css';

const THONG_BAO_LIMIT = 5;
const SKELETON_KEYS = Array.from({ length: THONG_BAO_LIMIT }, (_, index) => `sk-${index + 1}`);

function ThongBaoSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <p className={styles.srOnly}>Đang tải thông báo...</p>
      <ul className={styles.list} aria-hidden="true">
        {SKELETON_KEYS.map((key) => (
          <li key={key} className={styles.item}>
            <span className={`${styles.skeleton} ${styles.skeletonDate}`} />
            <span className={`${styles.skeleton} ${styles.skeletonTitle}`} />
            <span className={`${styles.skeleton} ${styles.skeletonText}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ThongBaoState({ icon, title, isError = false, children = null }) {
  return (
    <div className={styles.state} role={isError ? 'alert' : 'status'}>
      <span className={`${styles.stateIcon} ${isError ? styles.stateIconError : ''}`}>
        <Icon name={icon} size={24} />
      </span>
      <p className={styles.stateTitle}>{title}</p>
      {children}
    </div>
  );
}

function ThongBaoBody() {
  const { items, isPending, isError, isFetching, refetch } = useThongBaoMoiNhat(THONG_BAO_LIMIT);

  if (isPending) {
    return <ThongBaoSkeleton />;
  }

  if (isError) {
    return (
      <ThongBaoState icon="warning" title="Không thể tải thông báo" isError>
        <button
          type="button"
          className={styles.retryButton}
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? 'Đang tải...' : 'Thử lại'}
        </button>
      </ThongBaoState>
    );
  }

  if (items.length === 0) {
    return <ThongBaoState icon="bell" title="Chưa có thông báo nào" />;
  }

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <time dateTime={item.ngay} className={styles.date}>
            {formatDate(item.ngay)}
          </time>
          <h3 className={styles.itemTitle}>{item.tenThongBao}</h3>
          <p className={styles.itemDesc}>{toPlainText(item.noiDung)}</p>
        </li>
      ))}
    </ul>
  );
}

export default function TongQuanThongBao() {
  return (
    <section className={styles.card} aria-labelledby="tong-quan-thong-bao-title">
      <div className={styles.header}>
        <h2 id="tong-quan-thong-bao-title" className={styles.heading}>
          Thông báo mới nhất
        </h2>
        <Link to="/admin/thong-bao" className={styles.viewAll}>
          Xem tất cả
          <Icon name="chevronRight" size={16} />
        </Link>
      </div>
      <ThongBaoBody />
    </section>
  );
}
