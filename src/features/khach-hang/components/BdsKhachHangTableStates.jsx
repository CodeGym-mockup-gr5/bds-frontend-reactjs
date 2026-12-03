import {
  KhachHangTableActionButton,
  KhachHangTableSkeleton,
  KhachHangTableStateBox,
} from './KhachHangTableFeedback';

const BDS_SKELETON_COLUMNS = [
  { key: 'code', width: '56px' },
  { key: 'type', width: '52px' },
  { key: 'address', width: '190px' },
  { key: 'area', width: '48px' },
  { key: 'price', width: '100px' },
  { key: 'note', width: '96px' },
  { key: 'status', width: '68px' },
  { key: 'action', width: '96px' },
];

export function BdsKhachHangTableSkeleton() {
  return (
    <KhachHangTableSkeleton
      columnWidths={BDS_SKELETON_COLUMNS}
      ariaLabel="Đang tải danh sách bất động sản"
    />
  );
}

export function BdsKhachHangEmptyData() {
  return <KhachHangTableStateBox icon="home" title="Khách hàng chưa có bất động sản" />;
}

export function BdsKhachHangEmptySearch({ maKh, appliedKeyword, onReset }) {
  const ownerCode = maKh || 'khách hàng';
  const desc = appliedKeyword
    ? `Thử mã BĐS hoặc địa chỉ khác trong danh sách của ${ownerCode}.`
    : `Không có bất động sản nào phù hợp với bộ lọc trong danh sách của ${ownerCode}.`;

  return (
    <KhachHangTableStateBox
      icon="search"
      role="status"
      title="Không tìm thấy thông tin."
      description={desc}
    >
      <KhachHangTableActionButton label="Xóa tìm kiếm" onClick={onReset} />
    </KhachHangTableStateBox>
  );
}

export function BdsKhachHangError({ isNotFound, onRetry, onBackToList }) {
  return (
    <KhachHangTableStateBox
      icon="warning"
      tone="error"
      role="alert"
      title={isNotFound ? 'Không tìm thấy khách hàng' : 'Không thể tải danh sách bất động sản'}
      description={
        isNotFound
          ? 'Hồ sơ khách hàng không tồn tại hoặc đã bị xóa khỏi hệ thống.'
          : 'Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.'
      }
    >
      {isNotFound ? (
        <KhachHangTableActionButton label="Quay lại danh sách Khách hàng" onClick={onBackToList} />
      ) : (
        <KhachHangTableActionButton label="Thử lại" onClick={onRetry} />
      )}
    </KhachHangTableStateBox>
  );
}
