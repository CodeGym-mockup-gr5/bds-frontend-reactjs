import {
  KhachHangTableActionButton,
  KhachHangTableSkeleton,
  KhachHangTableStateBox,
} from './KhachHangTableFeedback';
import styles from './NhuCauPhuHopBdsTable.module.css';

const MATCHING_SKELETON_COLUMNS = [
  { key: 'code', width: '64px' },
  { key: 'name', width: '140px' },
  { key: 'type', width: '68px' },
  { key: 'location', width: '68px' },
  { key: 'area', width: '110px' },
  { key: 'budget', width: '110px' },
  { key: 'reason', width: '220px' },
];

export function NhuCauPhuHopBdsSkeleton() {
  return (
    <KhachHangTableSkeleton
      columnWidths={MATCHING_SKELETON_COLUMNS}
      ariaLabel="Đang tải danh sách nhu cầu phù hợp"
    />
  );
}

export function NhuCauPhuHopBdsEmpty({ onBack }) {
  return (
    <KhachHangTableStateBox
      icon="search"
      role="status"
      title="Chưa có nhu cầu phù hợp"
      description="Hiện chưa có nhu cầu mua đã duyệt nào đạt ngưỡng phù hợp (từ 60 điểm trở lên) cho bất động sản này."
    >
      <KhachHangTableActionButton label="Quay lại danh sách BĐS" onClick={onBack} />
    </KhachHangTableStateBox>
  );
}

export function NhuCauPhuHopBdsError({ errorStatus, errorMessage, onRetry, onBack }) {
  const isSold = errorStatus === 409;
  const isNotFound = errorStatus === 404;
  const isForbidden = errorStatus === 401 || errorStatus === 403;

  let title = 'Không thể tải danh sách nhu cầu phù hợp';
  let desc = errorMessage || 'Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.';
  let tone = 'error';

  if (isSold) {
    title = errorMessage || 'Bất động sản đã bán';
    desc = 'Bất động sản đã hoàn tất giao dịch nên không còn lọc nhu cầu mua phù hợp.';
    tone = 'warning';
  } else if (isNotFound) {
    title = errorMessage || 'Không tìm thấy bất động sản';
    desc = 'Bất động sản không tồn tại hoặc đã bị xóa khỏi hệ thống.';
  } else if (isForbidden) {
    title = 'Không có quyền truy cập';
    desc = errorMessage || 'Bạn không có quyền xem danh sách nhu cầu phù hợp.';
  }

  return (
    <KhachHangTableStateBox
      icon="warning"
      tone={tone}
      role="alert"
      title={title}
      description={desc}
    >
      {isSold || isNotFound || isForbidden ? (
        <KhachHangTableActionButton label="Quay lại danh sách BĐS" onClick={onBack} />
      ) : (
        <KhachHangTableActionButton label="Thử lại" onClick={onRetry} />
      )}
    </KhachHangTableStateBox>
  );
}

export function NhuCauPhuHopBdsOwnerMismatch({ batDongSan, onOpenOwnerRoute, onBack }) {
  const ownerCode = batDongSan?.maKh || 'chủ sở hữu';
  return (
    <KhachHangTableStateBox
      icon="warning"
      tone="warning"
      role="alert"
      title="Bất động sản không thuộc khách hàng trên đường dẫn"
      description={`${batDongSan?.maBds || 'Bất động sản này'} thuộc về ${ownerCode}. Vui lòng mở đúng trang của khách hàng sở hữu để tiếp tục.`}
    >
      <div className={styles.stateActions}>
        <button type="button" className={styles.primaryStateButton} onClick={onOpenOwnerRoute}>
          {`Chuyển tới ${ownerCode}`}
        </button>
        <KhachHangTableActionButton label={`Danh sách BĐS của ${ownerCode}`} onClick={onBack} />
      </div>
    </KhachHangTableStateBox>
  );
}
