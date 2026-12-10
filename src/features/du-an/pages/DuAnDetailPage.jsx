import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { PinIcon } from '../../../components/Icons';
import { formatNumber, formatPricePerM2, formatVietnameseDecimal } from '../../../utils/format';
import BatDongSanCard from '../../bat-dong-san/components/BatDongSanCard';
import BatDongSanCardSkeleton from '../../bat-dong-san/components/BatDongSanCardSkeleton';
import ImageGallery from '../../bat-dong-san/components/ImageGallery';
import { EmptyState, ErrorBanner } from '../../bat-dong-san/components/ListState';
import PageBreadcrumb from '../../bat-dong-san/components/PageBreadcrumb';
import ViTriBanDoCard from '../../bat-dong-san/components/ViTriBanDoCard';
import { hasValidCoordinates } from '../../bat-dong-san/utils/mapLinks';
import ThongBaoNoiDung from '../../thong-bao/components/ThongBaoNoiDung';
import DuAnDetailSkeleton from '../components/DuAnDetailSkeleton';
import DuAnStatusBadge from '../components/DuAnStatusBadge';
import { LOAI_HINH_OPTIONS, getOptionLabel } from '../constants/duAnOptions';
import useBatDongSanCuaDuAn from '../hooks/useBatDongSanCuaDuAn';
import useDuAnDetail from '../hooks/useDuAnDetail';
import { GIA_DANG_CAP_NHAT, formatDienTichCan, formatKhoangGiaDuAn } from '../utils/duAnFormat';
import styles from './DuAnDetailPage.module.css';

const LIST_PATH = '/du-an';
const FIRST_ENTRY_KEY = 'default';
const BDS_SKELETON_KEYS = ['bds-sk-1', 'bds-sk-2', 'bds-sk-3'];
const BASE_BREADCRUMB = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Dự án', to: LIST_PATH },
];

function buildScaleItems(duAn) {
  const items = [];
  if (duAn.tongDienTich !== null && duAn.tongDienTich !== undefined) {
    items.push({
      id: 'tongDienTich',
      label: 'Tổng diện tích',
      value: `${formatVietnameseDecimal(duAn.tongDienTich)} ha`,
    });
  }
  if (duAn.soBlock !== null && duAn.soBlock !== undefined) {
    items.push({
      id: 'soBlock',
      label: 'Số block',
      value: `${formatNumber(duAn.soBlock)} block`,
    });
  }
  if (duAn.soTang !== null && duAn.soTang !== undefined) {
    items.push({
      id: 'soTang',
      label: 'Số tầng',
      value: `${formatNumber(duAn.soTang)} tầng`,
    });
  }
  if (duAn.soCan !== null && duAn.soCan !== undefined) {
    items.push({
      id: 'soCan',
      label: 'Số căn',
      value: `${formatNumber(duAn.soCan)} căn`,
    });
  }
  const dienTichCan = formatDienTichCan(duAn.dienTichTu, duAn.dienTichDen);
  if (dienTichCan) {
    items.push({
      id: 'dienTichCan',
      label: 'Diện tích căn',
      value: dienTichCan,
    });
  }
  return items;
}

function DuAnMapSection({ duAn }) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const triggerResize = () => {
      window.dispatchEvent(new Event('resize'));
    };

    const frameId = window.requestAnimationFrame(triggerResize);
    const shortTimer = window.setTimeout(triggerResize, 150);
    const settleTimer = window.setTimeout(triggerResize, 350);

    let observer = null;
    if (typeof ResizeObserver !== 'undefined' && wrapperRef.current) {
      observer = new ResizeObserver(triggerResize);
      observer.observe(wrapperRef.current);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(shortTimer);
      window.clearTimeout(settleTimer);
      observer?.disconnect();
    };
  }, [duAn?.id, duAn?.viDo, duAn?.kinhDo]);

  return (
    <div ref={wrapperRef} className={styles.mapWrapper}>
      <ViTriBanDoCard batDongSan={duAn} />
    </div>
  );
}

function ThamKhaoGiaSection({ duAnId }) {
  const bdsQuery = useBatDongSanCuaDuAn(duAnId, { enabled: Boolean(duAnId) });

  const renderBody = () => {
    if (bdsQuery.isLoading) {
      return (
        <div className={styles.bdsGrid} aria-busy="true">
          {BDS_SKELETON_KEYS.map((key) => (
            <BatDongSanCardSkeleton key={key} />
          ))}
        </div>
      );
    }

    if (bdsQuery.isError) {
      return (
        <ErrorBanner
          title="Không tải được tin đăng thuộc dự án"
          message="Đã có lỗi kết nối hoặc máy chủ. Vui lòng thử lại."
          actionLabel="Thử lại"
          onAction={() => bdsQuery.refetch()}
        />
      );
    }

    if (!bdsQuery.items.length) {
      return (
        <div className={styles.emptyBds} role="status">
          Chưa có tin đăng trong dự án
        </div>
      );
    }

    return (
      <div className={styles.bdsGrid}>
        {bdsQuery.items.map((item) => (
          <BatDongSanCard key={item.id} batDongSan={item} />
        ))}
      </div>
    );
  };

  return (
    <section className={styles.sectionBlock} aria-labelledby="tham-khao-gia-mua-ban">
      <div className={styles.sectionHeader}>
        <h2 id="tham-khao-gia-mua-ban" className={styles.sectionTitle}>
          Tham khảo giá mua bán
        </h2>
      </div>
      {renderBody()}
    </section>
  );
}

function DetailBody({ detail, onBackToList }) {
  if (detail.isLoading) {
    return <DuAnDetailSkeleton />;
  }

  if (detail.isNotFound) {
    return (
      <EmptyState
        title="Không tìm thấy dự án"
        description="Dự án không tồn tại hoặc hiện không còn được hiển thị."
        actionLabel="Về danh sách dự án"
        onAction={onBackToList}
      />
    );
  }

  const { duAn } = detail;
  if (!duAn) {
    return (
      <ErrorBanner
        title="Không tải được thông tin dự án"
        message="Đã có lỗi kết nối hoặc máy chủ. Vui lòng thử lại."
        actionLabel="Thử lại"
        onAction={() => detail.refetch()}
      />
    );
  }

  const loaiHinhLabel = getOptionLabel(LOAI_HINH_OPTIONS, duAn.loaiHinh);
  const meta = [duAn.maDuAn, loaiHinhLabel, duAn.namBanGiao && `Bàn giao ${duAn.namBanGiao}`]
    .filter(Boolean)
    .join(' · ');
  const thongKe = duAn.thongKe || {};
  const soTinDangBan = thongKe.soTinDangBan ?? 0;
  const khoangGia = formatKhoangGiaDuAn(
    thongKe.giaMin ?? duAn.giaMin,
    thongKe.giaMax ?? duAn.giaMax,
  );
  const hasKhoangGia = khoangGia !== GIA_DANG_CAP_NHAT;
  const hasGiaM2 = Boolean(thongKe.giaM2TrungBinh);
  const giaM2TrungBinh = hasGiaM2 ? formatPricePerM2(thongKe.giaM2TrungBinh) : 'Đang cập nhật';
  const scaleItems = buildScaleItems(duAn);
  const showMap = hasValidCoordinates(duAn.viDo, duAn.kinhDo);

  return (
    <div className={styles.contentStack}>
      <header className={styles.card}>
        <div className={styles.headerBadges}>
          <DuAnStatusBadge tinhTrang={duAn.tinhTrang} className={styles.badgeBorder} />
          {meta && <span className={styles.meta}>{meta}</span>}
        </div>

        <h1 className={styles.title}>{duAn.ten}</h1>

        {duAn.moTaNgan && <p className={styles.summary}>{duAn.moTaNgan}</p>}

        <div className={styles.headerDetails}>
          {duAn.diaChi && (
            <p className={styles.detailLine}>
              <PinIcon size={16} className={styles.pin} />
              <span>{duAn.diaChi}</span>
            </p>
          )}
          {duAn.chuDauTu && (
            <p className={styles.developer}>
              Chủ đầu tư: <span className={styles.developerName}>{duAn.chuDauTu}</span>
            </p>
          )}
        </div>
      </header>

      <section className={styles.statsGrid} aria-label="Thống kê giao dịch dự án">
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Tin đang bán</span>
          <span className={styles.statValue}>{formatNumber(soTinDangBan)} tin</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Khoảng giá</span>
          <span
            className={
              hasKhoangGia ? `${styles.statValue} ${styles.statHighlight}` : styles.statMuted
            }
          >
            {khoangGia}
          </span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Giá/m² trung bình</span>
          <span className={hasGiaM2 ? styles.statValue : styles.statMuted}>{giaM2TrungBinh}</span>
        </div>
      </section>

      {scaleItems.length > 0 && (
        <section className={styles.card} aria-labelledby="quy-mo-du-an">
          <h2 id="quy-mo-du-an" className={styles.blockTitle}>
            Quy mô dự án
          </h2>
          <dl className={styles.scaleGrid}>
            {scaleItems.map((item) => (
              <div key={item.id} className={styles.scaleItem}>
                <dt className={styles.scaleLabel}>{item.label}</dt>
                <dd className={styles.scaleValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <ImageGallery key={duAn.id} hinhAnh={duAn.hinhAnh} alt={duAn.ten || 'Dự án bất động sản'} />

      {duAn.noiDung && (
        <section className={styles.card} aria-labelledby="gioi-thieu-du-an">
          <h2 id="gioi-thieu-du-an" className={styles.blockTitle}>
            Thông tin chi tiết
          </h2>
          <div className={styles.richContent}>
            <ThongBaoNoiDung noiDung={duAn.noiDung} />
          </div>
        </section>
      )}

      {showMap && <DuAnMapSection duAn={duAn} />}

      <ThamKhaoGiaSection duAnId={duAn.id} />
    </div>
  );
}

export default function DuAnDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const detail = useDuAnDetail(id);

  const handleBackToList = () => {
    if (location.key === FIRST_ENTRY_KEY || detail.isNotFound) {
      navigate(LIST_PATH);
      return;
    }
    navigate(-1);
  };

  const breadcrumb = [...BASE_BREADCRUMB, { label: detail.duAn?.ten || 'Chi tiết dự án' }];

  return (
    <div className={styles.page}>
      <PageBreadcrumb items={breadcrumb} fallbackPath={LIST_PATH} />
      <DetailBody detail={detail} onBackToList={handleBackToList} />
    </div>
  );
}
