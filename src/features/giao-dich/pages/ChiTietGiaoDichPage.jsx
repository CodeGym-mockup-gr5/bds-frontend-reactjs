import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon } from '../../../components/Icons';
import StatusBadge from '../../../components/StatusBadge';
import { formatArea, formatCurrency, formatDate } from '../../../utils/format';
import {
  HUONG_OPTIONS,
  LOAI_BDS_OPTIONS,
  VI_TRI_OPTIONS,
  getOptionLabel,
} from '../../bat-dong-san/constants/batDongSanOptions';
import GiaoDichInfoCard from '../components/GiaoDichInfoCard';
import { GiaoDichError } from '../components/GiaoDichListStates';
import GiaoDichStatusBadge from '../components/GiaoDichStatusBadge';
import XoaGiaoDichModal from '../components/XoaGiaoDichModal';
import { GIAO_DICH_LIST_PATH } from '../constants/giaoDichOptions';
import useChiTietGiaoDich from '../hooks/useChiTietGiaoDich';
import useXoaGiaoDich from '../hooks/useXoaGiaoDich';
import { formatMaVaTen, formatTyLeHoaHong } from '../utils/giaoDichFormat';
import styles from './ChiTietGiaoDichPage.module.css';

function giaoDichRows(gd) {
  return [
    { label: 'Mã giao dịch', value: gd.maGd },
    {
      label: 'Mã NV giao dịch · Tên NV',
      value: gd.nhanVien ? formatMaVaTen(gd.nhanVien.maNv, gd.nhanVien.hoTen) : null,
    },
    { label: 'Bên mua', value: gd.benMua ? formatMaVaTen(gd.benMua.maKh, gd.benMua.hoTen) : null },
    { label: 'Bên bán', value: gd.benBan ? formatMaVaTen(gd.benBan.maKh, gd.benBan.hoTen) : null },
    { label: 'Số tiền', value: formatCurrency(gd.soTien) },
    { label: 'Ngày giao dịch', value: formatDate(gd.ngayGd) },
    { label: 'Tỉ lệ hoa hồng', value: formatTyLeHoaHong(gd.tyLeHoaHong) },
    { label: 'Tình trạng', value: <GiaoDichStatusBadge tinhTrang={gd.tinhTrang} /> },
    { label: 'Mô tả', value: gd.moTa, wide: true },
  ];
}

function batDongSanRows(bds) {
  return [
    {
      label: 'Mã BĐS',
      value: (
        <Link className={styles.link} to={`/bat-dong-san/${bds.id}`}>
          {bds.maBds}
        </Link>
      ),
    },
    { label: 'Loại BĐS', value: getOptionLabel(LOAI_BDS_OPTIONS, bds.loaiBds) },
    { label: 'Vị trí', value: getOptionLabel(VI_TRI_OPTIONS, bds.viTri) },
    { label: 'Hướng', value: getOptionLabel(HUONG_OPTIONS, bds.huong) },
    { label: 'Diện tích', value: formatArea(bds.dienTich) },
    { label: 'Tình trạng', value: <StatusBadge tinhTrang={bds.tinhTrang} /> },
    { label: 'Địa chỉ', value: bds.diaChi, wide: true },
    { label: 'Ghi chú', value: bds.ghiChu, wide: true },
  ];
}

function DetailSkeleton() {
  return (
    <div className={styles.skeleton} aria-busy="true">
      <span role="status" className={styles.srOnly}>
        Đang tải chi tiết giao dịch...
      </span>
      <div className={`${styles.skeletonBar} ${styles.skeletonTitle}`} />
      <div className={styles.skeletonCard} />
      <div className={styles.skeletonCard} />
    </div>
  );
}

export default function ChiTietGiaoDichPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { giaoDich, isPending, isNotFound, isError, refetch } = useChiTietGiaoDich(id);
  const xoa = useXoaGiaoDich({ quayVeDanhSach: true });

  const backButton = (
    <button
      type="button"
      className={styles.backButton}
      onClick={() => navigate(GIAO_DICH_LIST_PATH)}
    >
      <ArrowLeftIcon size={16} />
      <span>Trở về</span>
    </button>
  );

  if (isPending) {
    return <DetailSkeleton />;
  }

  if (isNotFound) {
    return (
      <div className={styles.stateCard} role="status">
        <p className={styles.stateTitle}>Không tìm thấy giao dịch</p>
        <p className={styles.stateText}>Giao dịch không tồn tại hoặc đã bị xóa.</p>
        {backButton}
      </div>
    );
  }

  if (isError || !giaoDich) {
    return (
      <div className={styles.stateCard}>
        <GiaoDichError
          onRetry={() => refetch()}
          title="Không tải được chi tiết giao dịch"
          description="Đã có lỗi kết nối hoặc máy chủ. Vui lòng thử lại."
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 className={styles.title}>{`Giao dịch ${giaoDich.maGd}`}</h1>
          <GiaoDichStatusBadge tinhTrang={giaoDich.tinhTrang} />
        </div>
        <div className={styles.actions}>
          {backButton}
          {giaoDich.coTheXoa && (
            <button
              type="button"
              className={styles.deleteButton}
              onClick={() => xoa.openConfirm(giaoDich)}
            >
              Xóa
            </button>
          )}
          {giaoDich.coTheSua && (
            // SRS 5.8.2: opens the edit window, which is built in 5.8.4.
            <button
              type="button"
              className={styles.editButton}
              disabled
              title="Chức năng sửa giao dịch đang được phát triển"
            >
              Sửa thông tin
            </button>
          )}
        </div>
      </header>

      <div className={styles.cards}>
        <GiaoDichInfoCard title="Thông tin giao dịch" rows={giaoDichRows(giaoDich)} />
        {giaoDich.batDongSan ? (
          <GiaoDichInfoCard
            title="Thông tin bất động sản"
            rows={batDongSanRows(giaoDich.batDongSan)}
          />
        ) : (
          <GiaoDichInfoCard
            title="Thông tin bất động sản"
            rows={[{ label: 'Bất động sản', value: null, wide: true }]}
          />
        )}
      </div>

      <XoaGiaoDichModal
        isOpen={Boolean(xoa.selected)}
        maGd={xoa.selected?.maGd}
        isDeleting={xoa.isDeleting}
        onClose={xoa.closeConfirm}
        onConfirm={xoa.confirmDelete}
      />
    </div>
  );
}
