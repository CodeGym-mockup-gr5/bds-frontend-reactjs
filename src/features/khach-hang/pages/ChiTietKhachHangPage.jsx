import { Link, useNavigate, useParams } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';
import { ROLES } from '../../../utils/auth';
import { formatDate, formatPhone } from '../../../utils/format';
import DuyetKhachHangModal from '../components/DuyetKhachHangModal';
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  DocumentSearchIcon,
  EditIcon,
  HomeIcon,
  TrashIcon,
  XIcon,
} from '../components/KhachHangIcons';
import { KhachHangError, KhachHangLoading } from '../components/KhachHangListStates';
import TuChoiKhachHangModal from '../components/TuChoiKhachHangModal';
import XoaKhachHangModal from '../components/XoaKhachHangModal';
import {
  useBatDongSanKhachHangSummary,
  useNhuCauKhachHangSummary,
} from '../hooks/useBatDongSanKhachHang';
import useChiTietKhachHang from '../hooks/useChiTietKhachHang';
import useDuyetKhachHang from '../hooks/useDuyetKhachHang';
import useXoaKhachHang from '../hooks/useXoaKhachHang';
import styles from './ChiTietKhachHangPage.module.css';

function formatGioiTinh(gioiTinh) {
  if (gioiTinh === 'NAM') return 'Nam';
  if (gioiTinh === 'NU') return 'Nữ';
  return '—';
}

export default function ChiTietKhachHangPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hasRole, showToast } = useAuth();
  const isAdmin = hasRole([ROLES.ADMIN]);

  const { khachHang, isPending, isError, refetch } = useChiTietKhachHang(id);
  const { thongKe: bdsSummary } = useBatDongSanKhachHangSummary(khachHang?.id);
  const { totalNhuCau } = useNhuCauKhachHangSummary(khachHang?.id);
  const { selectedKhachHang, isDeleting, openDeleteModal, closeDeleteModal, confirmDelete } =
    useXoaKhachHang({
      onDeleted: () => navigate('/admin/khach-hang', { replace: true }),
    });
  const {
    selectedKhachHang: approveTarget,
    isApproving,
    openApproveModal,
    closeApproveModal,
    confirmApprove,
    rejectedKhachHang,
    isRejecting,
    rejectFieldError,
    clearRejectFieldError,
    openRejectModal,
    closeRejectModal,
    confirmReject,
  } = useDuyetKhachHang();

  if (isPending) {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <KhachHangLoading />
        </div>
      </div>
    );
  }

  if (isError || !khachHang) {
    return (
      <div className={styles.page}>
        <Link to="/admin/khach-hang" className={styles.backLink}>
          <ArrowLeftIcon size={16} />
          <span>Quay lại danh sách Khách hàng</span>
        </Link>
        <div className={styles.card}>
          <KhachHangError onRetry={() => refetch()} />
        </div>
      </div>
    );
  }

  const maKh = khachHang.maKh || `KH${String(khachHang.id).padStart(3, '0')}`;
  const isChoDuyet = khachHang.laKhBan && khachHang.trangThaiDuyet === 'CHO_DUYET';
  const isTuChoi = khachHang.laKhBan && khachHang.trangThaiDuyet === 'TU_CHOI';
  const nhuCauSummaryText =
    totalNhuCau !== null
      ? `Xem và quản lý các nhu cầu mua bất động sản của khách hàng này (${totalNhuCau} nhu cầu).`
      : 'Xem và quản lý các nhu cầu mua bất động sản của khách hàng này.';
  const bdsSummaryText = bdsSummary
    ? `Xem và quản lý danh sách tin đăng bất động sản thuộc sở hữu của khách hàng này (${bdsSummary.tatCa} BĐS).`
    : 'Xem và quản lý danh sách tin đăng bất động sản thuộc sở hữu của khách hàng này.';

  const handleViewNhuCauCuaKhachHang = () => {
    showToast(`Màn hình danh sách nhu cầu của ${maKh} chưa được tích hợp.`, 'success');
  };

  const renderStatusBadge = () => {
    if (!khachHang.laKhBan) return null;
    if (isChoDuyet) {
      return <span className={styles.statusPending}>• Chờ duyệt</span>;
    }
    if (isTuChoi) {
      return (
        <span className={styles.statusRejected}>
          <AlertCircleIcon size={14} />
          <span>Bị từ chối</span>
        </span>
      );
    }
    return <span className={styles.statusApproved}>• Đã duyệt</span>;
  };

  return (
    <div className={styles.page}>
      <Link to="/admin/khach-hang" className={styles.backLink}>
        <ArrowLeftIcon size={16} />
        <span>Quay lại danh sách Khách hàng</span>
      </Link>

      <div className={styles.header}>
        <h1 className={styles.title}>
          <span>Chi tiết khách hàng </span>
          <span className={styles.titleCode}>{maKh}</span>
        </h1>

        {isAdmin && (
          <div className={styles.headerActions}>
            {isChoDuyet && (
              <>
                <button
                  type="button"
                  className={styles.rejectButton}
                  onClick={() => openRejectModal(khachHang)}
                >
                  <XIcon size={14} />
                  <span>Từ chối</span>
                </button>
                <button
                  type="button"
                  className={styles.approveButton}
                  onClick={() => openApproveModal(khachHang)}
                >
                  <CheckIcon size={14} />
                  <span>Duyệt</span>
                </button>
              </>
            )}
            <button
              type="button"
              className={styles.editButton}
              onClick={() => navigate(`/admin/khach-hang/${khachHang.id}/sua`)}
            >
              <EditIcon size={14} />
              <span>Sửa thông tin</span>
            </button>
            <button
              type="button"
              className={styles.deleteButton}
              onClick={() => openDeleteModal(khachHang)}
            >
              <TrashIcon size={14} />
              <span>Xóa</span>
            </button>
          </div>
        )}
      </div>

      <section className={styles.card} aria-labelledby="section-basic-info">
        <div className={styles.cardHeader}>
          <h2 id="section-basic-info" className={styles.cardTitle}>
            Thông tin cơ bản
          </h2>
          {renderStatusBadge()}
        </div>

        {isTuChoi && khachHang.lyDoTuChoi && (
          <div className={styles.rejectionBox} role="alert">
            <AlertCircleIcon size={18} className={styles.rejectionIcon} />
            <p className={styles.rejectionText}>
              <strong>Lý do từ chối: </strong>
              <span>{khachHang.lyDoTuChoi}</span>
            </p>
          </div>
        )}

        <dl className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <dt className={styles.infoLabel}>Mã khách hàng</dt>
            <dd className={styles.infoValue}>{maKh}</dd>
          </div>

          <div className={styles.infoItem}>
            <dt className={styles.infoLabel}>Họ và tên</dt>
            <dd className={styles.infoValue}>{khachHang.hoTen}</dd>
          </div>

          <div className={styles.infoItem}>
            <dt className={styles.infoLabel}>Loại khách hàng</dt>
            <dd className={styles.badgeRow}>
              {khachHang.laKhMua && <span className={styles.roleBadge}>Khách mua</span>}
              {khachHang.laKhBan && <span className={styles.roleBadge}>Khách bán</span>}
            </dd>
          </div>

          <div className={styles.infoItem}>
            <dt className={styles.infoLabel}>Giới tính</dt>
            <dd className={styles.infoValue}>{formatGioiTinh(khachHang.gioiTinh)}</dd>
          </div>

          <div className={styles.infoItem}>
            <dt className={styles.infoLabel}>Ngày sinh</dt>
            <dd className={styles.infoValue}>
              {khachHang.ngaySinh ? formatDate(khachHang.ngaySinh) : '—'}
            </dd>
          </div>

          <div className={styles.infoItem}>
            <dt className={styles.infoLabel}>Số điện thoại</dt>
            <dd className={styles.infoValue}>
              {khachHang.soDienThoai ? formatPhone(khachHang.soDienThoai) : '—'}
            </dd>
          </div>

          <div className={styles.infoItem}>
            <dt className={styles.infoLabel}>Email</dt>
            <dd className={styles.infoValue}>{khachHang.email || '—'}</dd>
          </div>

          {isAdmin && (
            <div className={styles.infoItem}>
              <dt className={styles.infoLabel}>Số CCCD</dt>
              <dd className={styles.infoValue}>{khachHang.soCccd || '—'}</dd>
            </div>
          )}

          {khachHang.tenDangNhap && (
            <div className={styles.infoItem}>
              <dt className={styles.infoLabel}>Tên đăng nhập</dt>
              <dd className={styles.infoValue}>{khachHang.tenDangNhap}</dd>
            </div>
          )}

          <div className={`${styles.infoItem} ${styles.colFull}`}>
            <dt className={styles.infoLabel}>Địa chỉ</dt>
            <dd className={styles.infoValue}>{khachHang.diaChi || '—'}</dd>
          </div>
        </dl>
      </section>

      <div className={styles.navGrid}>
        <section className={styles.navCard} aria-labelledby="section-customer-demands">
          <div className={styles.navIconBox}>
            <DocumentSearchIcon size={20} />
          </div>
          <h2 id="section-customer-demands" className={styles.navTitle}>
            {`Nhu cầu của ${maKh}`}
          </h2>
          <p className={styles.navDesc}>{nhuCauSummaryText}</p>
          <button type="button" className={styles.navButton} onClick={handleViewNhuCauCuaKhachHang}>
            <span>Xem danh sách nhu cầu</span>
            <ArrowRightIcon size={16} />
          </button>
        </section>

        <section className={styles.navCard} aria-labelledby="section-customer-bds">
          <div className={styles.navIconBox}>
            <HomeIcon size={20} />
          </div>
          <h2 id="section-customer-bds" className={styles.navTitle}>
            {`Bất động sản của ${maKh}`}
          </h2>
          <p className={styles.navDesc}>{bdsSummaryText}</p>
          <Link to={`/admin/khach-hang/${khachHang.id}/bat-dong-san`} className={styles.navButton}>
            <span>Xem danh sách bất động sản</span>
            <ArrowRightIcon size={16} />
          </Link>
        </section>
      </div>

      <XoaKhachHangModal
        khachHang={selectedKhachHang}
        isDeleting={isDeleting}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      <DuyetKhachHangModal
        khachHang={approveTarget}
        isApproving={isApproving}
        onClose={closeApproveModal}
        onConfirm={confirmApprove}
      />

      <TuChoiKhachHangModal
        khachHang={rejectedKhachHang}
        isRejecting={isRejecting}
        serverError={rejectFieldError}
        onClearServerError={clearRejectFieldError}
        onClose={closeRejectModal}
        onConfirm={confirmReject}
      />
    </div>
  );
}
