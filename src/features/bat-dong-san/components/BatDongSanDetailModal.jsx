import { useEffect } from 'react';
import Icon from '../../../components/Icon';
import Modal from '../../../components/Modal';
import { LOAI_BDS_OPTIONS, getOptionLabel } from '../constants/batDongSanOptions';
import useChiTietBatDongSanModal from '../hooks/useChiTietBatDongSanModal';
import BatDongSanDetailSpecs from './BatDongSanDetailSpecs';
import BatDongSanDetailSummary from './BatDongSanDetailSummary';
import ImageGallery from './ImageGallery';
import styles from './BatDongSanDetailModal.module.css';

const SPEC_SKELETON_KEYS = ['spec-1', 'spec-2', 'spec-3', 'spec-4', 'spec-5', 'spec-6'];
const DEFAULT_ALT = 'Bất động sản';

function DetailModalSkeleton() {
  return (
    <div className={styles.content} role="status" aria-busy="true">
      <p className={styles.srOnly}>Đang tải chi tiết bất động sản...</p>
      <div className={styles.topGrid} aria-hidden="true">
        <span className={`${styles.skeleton} ${styles.skeletonMedia}`} />
        <div className={styles.skeletonSummary}>
          <span className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonShort}`} />
          <span className={`${styles.skeleton} ${styles.skeletonPrice}`} />
          <span className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonMedium}`} />
          <span className={`${styles.skeleton} ${styles.skeletonLine}`} />
        </div>
      </div>
      <div className={styles.skeletonSpecs} aria-hidden="true">
        {SPEC_SKELETON_KEYS.map((key) => (
          <div key={key} className={styles.skeletonSpecItem}>
            <span className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonShort}`} />
            <span
              className={`${styles.skeleton} ${styles.skeletonLine} ${styles.skeletonMedium}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailModalError({ isNotFound, message, onRetry }) {
  const title = isNotFound ? 'Không tìm thấy bất động sản' : 'Không thể tải chi tiết bất động sản';
  const description =
    message ||
    (isNotFound
      ? 'Bất động sản không tồn tại hoặc đã bị xóa khỏi hệ thống.'
      : 'Đã có lỗi kết nối hoặc máy chủ. Vui lòng thử lại.');

  return (
    <div className={styles.statePanel} role="alert">
      <span className={styles.stateIcon}>
        <Icon name="warning" size={32} />
      </span>
      <h3 className={styles.stateTitle}>{title}</h3>
      <p className={styles.stateText}>{description}</p>
      <button type="button" className={styles.primaryButton} onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}

function DetailModalBody({ detail }) {
  if (detail.isLoading) {
    return <DetailModalSkeleton />;
  }

  if (detail.isError || !detail.batDongSan) {
    return (
      <DetailModalError
        isNotFound={detail.isNotFound}
        message={detail.errorMessage}
        onRetry={() => detail.refetch()}
      />
    );
  }

  const { batDongSan } = detail;
  const loaiLabel = getOptionLabel(LOAI_BDS_OPTIONS, batDongSan.loaiBds);
  const imageAlt = [loaiLabel, batDongSan.diaChi].filter(Boolean).join(' ') || DEFAULT_ALT;

  return (
    <div className={styles.content}>
      <div className={styles.topGrid}>
        <ImageGallery key={batDongSan.id} hinhAnh={batDongSan.hinhAnh} alt={imageAlt} />
        <BatDongSanDetailSummary batDongSan={batDongSan} />
      </div>
      <BatDongSanDetailSpecs batDongSan={batDongSan} />
    </div>
  );
}

export default function BatDongSanDetailModal({ selectedId, onClose }) {
  const isOpen = Boolean(selectedId);
  const detail = useChiTietBatDongSanModal(selectedId);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const title = detail.batDongSan?.maBds
    ? `Chi tiết bất động sản · ${detail.batDongSan.maBds}`
    : 'Chi tiết bất động sản';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      maxWidth="960px"
      footer={
        <button type="button" className={styles.closeButton} onClick={onClose}>
          Đóng
        </button>
      }
    >
      <DetailModalBody detail={detail} />
    </Modal>
  );
}
