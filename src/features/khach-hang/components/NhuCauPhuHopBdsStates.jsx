import Icon from '../../../components/Icon';
import styles from './NhuCauPhuHopBdsTable.module.css';

const SKELETON_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5'];

export function NhuCauPhuHopBdsSkeleton() {
  return (
    <div
      className={styles.skeletonList}
      aria-busy="true"
      aria-label="Đang tải danh sách nhu cầu phù hợp"
    >
      {SKELETON_ROWS.map((rowKey) => (
        <div key={rowKey} className={styles.skeletonRow}>
          <span className={`${styles.skeletonBar} ${styles.skCode}`} />
          <span className={`${styles.skeletonBar} ${styles.skName}`} />
          <span className={`${styles.skeletonBar} ${styles.skSmall}`} />
          <span className={`${styles.skeletonBar} ${styles.skSmall}`} />
          <span className={`${styles.skeletonBar} ${styles.skMedium}`} />
          <span className={`${styles.skeletonBar} ${styles.skMedium}`} />
          <span className={`${styles.skeletonBar} ${styles.skReason}`} />
        </div>
      ))}
    </div>
  );
}

export function NhuCauPhuHopBdsEmpty({ onBack }) {
  return (
    <div className={styles.stateBox} role="status">
      <div className={styles.stateIconCircle}>
        <Icon name="search" size={24} />
      </div>
      <h3 className={styles.stateTitle}>Chưa có nhu cầu phù hợp</h3>
      <p className={styles.stateDesc}>
        Hiện chưa có nhu cầu mua đã duyệt nào đạt ngưỡng phù hợp (từ 60 điểm trở lên) cho bất động
        sản này.
      </p>
      <button type="button" className={styles.stateButton} onClick={onBack}>
        Quay lại danh sách BĐS
      </button>
    </div>
  );
}

export function NhuCauPhuHopBdsError({ errorStatus, errorMessage, onRetry, onBack }) {
  const isSold = errorStatus === 409;
  const isNotFound = errorStatus === 404;
  const isForbidden = errorStatus === 401 || errorStatus === 403;

  let title = 'Không thể tải danh sách nhu cầu phù hợp';
  let desc = errorMessage || 'Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.';
  let iconClass = `${styles.stateIconCircle} ${styles.errorCircle}`;

  if (isSold) {
    title = errorMessage || 'Bất động sản đã bán';
    desc = 'Bất động sản đã hoàn tất giao dịch nên không còn lọc nhu cầu mua phù hợp.';
    iconClass = `${styles.stateIconCircle} ${styles.warningCircle}`;
  } else if (isNotFound) {
    title = errorMessage || 'Không tìm thấy bất động sản';
    desc = 'Bất động sản không tồn tại hoặc đã bị xóa khỏi hệ thống.';
  } else if (isForbidden) {
    title = 'Không có quyền truy cập';
    desc = errorMessage || 'Bạn không có quyền xem danh sách nhu cầu phù hợp.';
  }

  return (
    <div className={styles.stateBox} role="alert">
      <div className={iconClass}>
        <Icon name="warning" size={24} />
      </div>
      <h3 className={styles.stateTitle}>{title}</h3>
      <p className={styles.stateDesc}>{desc}</p>
      {isSold || isNotFound || isForbidden ? (
        <button type="button" className={styles.stateButton} onClick={onBack}>
          Quay lại danh sách BĐS
        </button>
      ) : (
        <button type="button" className={styles.stateButton} onClick={onRetry}>
          Thử lại
        </button>
      )}
    </div>
  );
}

export function NhuCauPhuHopBdsInlineError({ errorMessage, onRetry }) {
  return (
    <div className={styles.inlineErrorBanner} role="alert">
      <div className={styles.inlineErrorContent}>
        <Icon name="warning" size={18} />
        <span>{errorMessage || 'Không thể cập nhật dữ liệu mới. Đang giữ danh sách hiện có.'}</span>
      </div>
      <button type="button" className={styles.inlineRetryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}

export function NhuCauPhuHopBdsOwnerMismatch({ batDongSan, onOpenOwnerRoute, onBack }) {
  const ownerCode = batDongSan?.maKh || 'chủ sở hữu';
  return (
    <div className={styles.stateBox} role="alert">
      <div className={`${styles.stateIconCircle} ${styles.warningCircle}`}>
        <Icon name="warning" size={24} />
      </div>
      <h3 className={styles.stateTitle}>Bất động sản không thuộc khách hàng trên đường dẫn</h3>
      <p className={styles.stateDesc}>
        {`${batDongSan?.maBds || 'Bất động sản này'} thuộc về ${ownerCode}. Vui lòng mở đúng trang của khách hàng sở hữu để tiếp tục.`}
      </p>
      <div className={styles.stateActions}>
        <button type="button" className={styles.primaryStateButton} onClick={onOpenOwnerRoute}>
          {`Chuyển tới ${ownerCode}`}
        </button>
        <button type="button" className={styles.stateButton} onClick={onBack}>
          {`Danh sách BĐS của ${ownerCode}`}
        </button>
      </div>
    </div>
  );
}
