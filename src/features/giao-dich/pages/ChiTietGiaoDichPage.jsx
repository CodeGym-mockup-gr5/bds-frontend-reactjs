import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { formatArea, formatCurrency, formatDate } from '../../../utils/format';
import {
  ChiTietGiaoDichError,
  ChiTietGiaoDichLoading,
  ChiTietGiaoDichNotFound,
} from '../components/ChiTietGiaoDichStates';
import GiaoDichFormModal from '../components/GiaoDichFormModal';
import GiaoDichInfoField from '../components/GiaoDichInfoField';
import GiaoDichStatusBadge from '../components/GiaoDichStatusBadge';
import XoaGiaoDichModal from '../components/XoaGiaoDichModal';
import { GIAO_DICH_LIST_PATH } from '../constants/giaoDichOptions';
import useChiTietGiaoDich from '../hooks/useChiTietGiaoDich';
import useXoaGiaoDich from '../hooks/useXoaGiaoDich';
import {
  formatHuong,
  formatLoaiBds,
  formatMaVaTen,
  formatTinhTrangBds,
  formatTyLeHoaHong,
  formatViTri,
  tinhLoiNhuan,
} from '../utils/giaoDichFormat';
import styles from './ChiTietGiaoDichPage.module.css';

/*
 * SRS 5.8.2 and the Sprint 2 Figma frame 5.8.2_Chi-tiet-giao-dich_Desktop.
 * The expected price and the history card of the frame are left out: the API has no price for the
 * property of a transaction and no change history (agreed with the team).
 * A null staff member, customer or property means the record was soft-deleted and shows a dash.
 */
function KhachHangLink({ khachHang }) {
  return (
    <Link className={styles.link} to={`/admin/khach-hang/${khachHang.id}`}>
      {formatMaVaTen(khachHang.maKh, khachHang.hoTen)}
    </Link>
  );
}

function ThongTinGiaoDich({ giaoDich }) {
  return (
    <section className={styles.card} aria-labelledby="thong-tin-giao-dich">
      <h2 id="thong-tin-giao-dich" className={styles.cardTitle}>
        Thông tin giao dịch
      </h2>
      <dl className={styles.grid}>
        <GiaoDichInfoField label="Mã giao dịch">{giaoDich.maGd}</GiaoDichInfoField>
        <GiaoDichInfoField label="Nhân viên giao dịch">
          {giaoDich.nhanVien && (
            <span className={styles.highlight}>
              {formatMaVaTen(giaoDich.nhanVien.maNv, giaoDich.nhanVien.hoTen)}
            </span>
          )}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Bên mua">
          {giaoDich.benMua && <KhachHangLink khachHang={giaoDich.benMua} />}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Bên bán (chủ sở hữu BĐS)">
          {giaoDich.benBan && <KhachHangLink khachHang={giaoDich.benBan} />}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Số tiền">{formatCurrency(giaoDich.soTien)}</GiaoDichInfoField>
        <GiaoDichInfoField label="Ngày giao dịch">{formatDate(giaoDich.ngayGd)}</GiaoDichInfoField>
        <GiaoDichInfoField label="Tỷ lệ hoa hồng">
          {formatTyLeHoaHong(giaoDich.tyLeHoaHong)}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Tình trạng">
          <GiaoDichStatusBadge tinhTrang={giaoDich.tinhTrang} />
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Mô tả" fullWidth>
          {giaoDich.moTa}
        </GiaoDichInfoField>
      </dl>
    </section>
  );
}

function ThongTinBatDongSan({ bds }) {
  return (
    <section className={styles.card} aria-labelledby="thong-tin-bat-dong-san">
      <div className={styles.cardHeader}>
        <h2 id="thong-tin-bat-dong-san" className={styles.cardTitle}>
          Thông tin bất động sản
        </h2>
        {bds && (
          <Link className={styles.cardLink} to={`/bat-dong-san/${bds.id}`}>
            Xem chi tiết BĐS →
          </Link>
        )}
      </div>
      <dl className={styles.grid}>
        <GiaoDichInfoField label="Mã BĐS">
          {bds?.maBds && <span className={styles.highlight}>{bds.maBds}</span>}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Loại BĐS">{bds && formatLoaiBds(bds.loaiBds)}</GiaoDichInfoField>
        <GiaoDichInfoField label="Địa chỉ" fullWidth>
          {bds?.diaChi}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Vị trí">{bds && formatViTri(bds.viTri)}</GiaoDichInfoField>
        <GiaoDichInfoField label="Hướng">{bds && formatHuong(bds.huong)}</GiaoDichInfoField>
        <GiaoDichInfoField label="Diện tích">{bds && formatArea(bds.dienTich)}</GiaoDichInfoField>
        <GiaoDichInfoField label="Tình trạng BĐS">
          {bds && formatTinhTrangBds(bds.tinhTrang)}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Ghi chú" fullWidth>
          {bds?.ghiChu}
        </GiaoDichInfoField>
      </dl>
    </section>
  );
}

function TomTatTaiChinh({ giaoDich }) {
  const loiNhuan = tinhLoiNhuan(giaoDich.soTien, giaoDich.tyLeHoaHong);

  return (
    <section className={styles.card} aria-labelledby="tom-tat-tai-chinh">
      <h2 id="tom-tat-tai-chinh" className={styles.cardTitle}>
        Tóm tắt tài chính
      </h2>
      <dl className={styles.summary}>
        <GiaoDichInfoField label="Số tiền giao dịch">
          {formatCurrency(giaoDich.soTien) && (
            <span className={styles.amount}>{formatCurrency(giaoDich.soTien)}</span>
          )}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Tỷ lệ hoa hồng">
          {formatTyLeHoaHong(giaoDich.tyLeHoaHong)}
        </GiaoDichInfoField>
        <GiaoDichInfoField label="Lợi nhuận dự kiến">
          {loiNhuan !== null && (
            <span className={`${styles.amount} ${styles.profit}`}>{formatCurrency(loiNhuan)}</span>
          )}
        </GiaoDichInfoField>
      </dl>
      <p className={styles.note}>
        Lợi nhuận = Số tiền × Tỷ lệ hoa hồng (Q05). Chỉ tính vào thống kê khi giao dịch Thành công.
      </p>
    </section>
  );
}

export default function ChiTietGiaoDichPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSuaOpen, setIsSuaOpen] = useState(false);
  const { giaoDich, isPending, isNotFound, isError, errorMessage, refetch } =
    useChiTietGiaoDich(id);
  const { selectedGiaoDich, isDeleting, openDeleteModal, closeDeleteModal, confirmDelete } =
    useXoaGiaoDich({ onDeleted: () => navigate(GIAO_DICH_LIST_PATH, { replace: true }) });

  if (isNotFound) {
    return <ChiTietGiaoDichNotFound />;
  }
  if (isError) {
    return <ChiTietGiaoDichError message={errorMessage} onRetry={() => refetch()} />;
  }
  if (isPending || !giaoDich) {
    return <ChiTietGiaoDichLoading />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{`Giao dịch ${giaoDich.maGd}`}</h1>
          <GiaoDichStatusBadge tinhTrang={giaoDich.tinhTrang} />
        </div>
        <div className={styles.actions}>
          <Link to={GIAO_DICH_LIST_PATH} className={styles.backButton}>
            ← Trở về
          </Link>
          {giaoDich.coTheXoa && (
            <button
              type="button"
              className={styles.deleteButton}
              onClick={() => openDeleteModal(giaoDich)}
            >
              Xóa
            </button>
          )}
          {giaoDich.coTheSua && (
            <button type="button" className={styles.editButton} onClick={() => setIsSuaOpen(true)}>
              Sửa thông tin
            </button>
          )}
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.column}>
          <ThongTinGiaoDich giaoDich={giaoDich} />
          <ThongTinBatDongSan bds={giaoDich.batDongSan} />
        </div>
        <TomTatTaiChinh giaoDich={giaoDich} />
      </div>

      <XoaGiaoDichModal
        giaoDich={selectedGiaoDich}
        isDeleting={isDeleting}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      {/* SRS 5.8.4: the detail reloads after saving, so the buttons follow the new permissions. */}
      <GiaoDichFormModal
        isOpen={isSuaOpen}
        giaoDich={giaoDich}
        onClose={() => setIsSuaOpen(false)}
        onSaved={() => setIsSuaOpen(false)}
      />
    </div>
  );
}
