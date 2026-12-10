import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, ImageIcon, PinIcon } from '../../../components/Icons';
import resolveAssetUrl from '../../../utils/url';
import { VI_TRI_OPTIONS } from '../../bat-dong-san/constants/batDongSanOptions';
import { LOAI_HINH_OPTIONS, getOptionLabel } from '../constants/duAnOptions';
import { GIA_DANG_CAP_NHAT, formatKhoangGiaDuAn } from '../utils/duAnFormat';
import DuAnStatusBadge from './DuAnStatusBadge';
import styles from './DuAnCard.module.css';

function CardImage({ src, alt }) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={styles.noImage}>
        <ImageIcon size={32} />
        <span>Chưa có ảnh</span>
      </div>
    );
  }

  return (
    <img
      className={styles.image}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}

export default function DuAnCard({ duAn }) {
  const { id, maDuAn, ten, loaiHinh, viTri, diaChi, tinhTrang, namBanGiao, giaMin, giaMax } = duAn;
  const loaiHinhLabel = getOptionLabel(LOAI_HINH_OPTIONS, loaiHinh);
  const viTriLabel = getOptionLabel(VI_TRI_OPTIONS, viTri);
  const meta = [maDuAn, loaiHinhLabel, viTriLabel].filter(Boolean);
  const anhDaiDienUrl = resolveAssetUrl(duAn.anhDaiDien);
  const giaText = formatKhoangGiaDuAn(giaMin, giaMax);
  const hasPrice = giaText !== GIA_DANG_CAP_NHAT;

  return (
    <Link to={`/du-an/${id}`} className={styles.card}>
      <div className={styles.media}>
        <CardImage key={anhDaiDienUrl} src={anhDaiDienUrl} alt={ten || 'Dự án bất động sản'} />
        <DuAnStatusBadge tinhTrang={tinhTrang} className={styles.badge} />
        {namBanGiao && <span className={styles.handover}>Bàn giao {namBanGiao}</span>}
      </div>

      <div className={styles.body}>
        {meta.length > 0 && <p className={styles.meta}>{meta.join(' · ')}</p>}

        <h3 className={styles.name} title={ten}>
          {ten}
        </h3>

        <p className={hasPrice ? styles.price : styles.priceEmpty}>{giaText}</p>

        {diaChi && (
          <p className={styles.address} title={diaChi}>
            <PinIcon size={16} className={styles.pin} />
            <span className={styles.addressText}>{diaChi}</span>
          </p>
        )}

        <span className={styles.more}>
          Chi tiết dự án
          <ArrowUpRightIcon size={16} />
        </span>
      </div>
    </Link>
  );
}
