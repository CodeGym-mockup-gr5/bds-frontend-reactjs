import { AlertIcon, SearchXIcon } from '../../../components/Icons';
import styles from './GiaoDichListStates.module.css';

const SKELETON_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5'];
const SKELETON_COLUMNS = [
  'code',
  'desc',
  'staff',
  'buyer',
  'seller',
  'bds',
  'money',
  'date',
  'status',
];

export function GiaoDichLoading() {
  return (
    <>
      <span role="status" className={styles.srOnly}>
        Đang tải danh sách giao dịch...
      </span>
      <div className={styles.skeletonContainer} aria-busy="true">
        <div className={styles.skeletonTitle} />
        {SKELETON_ROWS.map((row) => (
          <div key={row} className={styles.skeletonRow}>
            {SKELETON_COLUMNS.map((col) => (
              <div key={col} className={`${styles.skeletonBar} ${styles[col]}`} />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export function GiaoDichEmptySearch({ tuKhoa, onClear }) {
  return (
    <div className={styles.stateContainer} role="status">
      <SearchXIcon className={styles.mutedIcon} size={48} />
      <p className={styles.title}>Không tìm thấy thông tin.</p>
      <p className={styles.description}>{`Không có giao dịch nào khớp từ khóa “${tuKhoa}”.`}</p>
      <button type="button" className={styles.secondaryButton} onClick={onClear}>
        Xóa từ khóa
      </button>
    </div>
  );
}

export function GiaoDichEmptyData() {
  return (
    <div className={styles.stateContainer} role="status">
      <p className={styles.title}>Chưa có giao dịch nào</p>
      <p className={styles.description}>Các giao dịch mới tạo sẽ hiển thị tại đây.</p>
    </div>
  );
}

export function GiaoDichError({
  onRetry,
  title = 'Không tải được danh sách giao dịch',
  description = 'Đã có lỗi kết nối hoặc máy chủ. Từ khóa của bạn vẫn được giữ nguyên.',
}) {
  return (
    <div className={styles.stateContainer} role="alert">
      <AlertIcon className={styles.errorIcon} size={48} />
      <p className={styles.title}>{title}</p>
      <p className={styles.description}>{description}</p>
      <button type="button" className={styles.primaryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
