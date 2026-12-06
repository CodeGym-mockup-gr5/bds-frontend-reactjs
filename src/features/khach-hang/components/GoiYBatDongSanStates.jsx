import {
  KhachHangTableActionButton,
  KhachHangTableSkeleton,
  KhachHangTableStateBox,
} from './KhachHangTableFeedback';

const BACK_LABEL = 'Trở về trang nhu cầu';

const GOI_Y_SKELETON_COLUMNS = [
  { key: 'code', width: '72px' },
  { key: 'owner', width: '140px' },
  { key: 'type', width: '68px' },
  { key: 'location', width: '68px' },
  { key: 'area', width: '80px' },
  { key: 'price', width: '120px' },
  { key: 'reason', width: '220px' },
];

export function GoiYBatDongSanSkeleton({ minWidth }) {
  return (
    <KhachHangTableSkeleton
      columnWidths={GOI_Y_SKELETON_COLUMNS}
      minWidth={minWidth}
      ariaLabel="Đang tải gợi ý bất động sản"
    />
  );
}

export function GoiYBatDongSanEmpty({ onBack }) {
  return (
    <KhachHangTableStateBox
      icon="search"
      role="status"
      title="Chưa có BĐS phù hợp với nhu cầu này"
      description="Hệ thống chỉ gợi ý bất động sản có sẵn, cùng loại và đạt từ 60 điểm phù hợp trở lên."
    >
      <KhachHangTableActionButton label={BACK_LABEL} onClick={onBack} />
    </KhachHangTableStateBox>
  );
}

export function GoiYBatDongSanError({ errorStatus, errorMessage, onRetry, onBack }) {
  if (errorStatus === 404) {
    return (
      <KhachHangTableStateBox
        icon="warning"
        tone="error"
        role="alert"
        title="Không tìm thấy nhu cầu"
        description="Nhu cầu không tồn tại hoặc đã bị xóa khỏi hệ thống."
      >
        <KhachHangTableActionButton label={BACK_LABEL} onClick={onBack} />
      </KhachHangTableStateBox>
    );
  }

  if (errorStatus === 409) {
    return (
      <KhachHangTableStateBox
        icon="warning"
        tone="warning"
        role="alert"
        title="Nhu cầu chưa được duyệt nên chưa có gợi ý"
        description="Gợi ý bất động sản chỉ có sau khi Admin duyệt nhu cầu."
      >
        <KhachHangTableActionButton label={BACK_LABEL} onClick={onBack} />
      </KhachHangTableStateBox>
    );
  }

  return (
    <KhachHangTableStateBox
      icon="warning"
      tone="error"
      role="alert"
      title="Không thể tải gợi ý bất động sản"
      description={errorMessage || 'Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại.'}
    >
      <KhachHangTableActionButton label="Thử lại" onClick={onRetry} />
    </KhachHangTableStateBox>
  );
}
