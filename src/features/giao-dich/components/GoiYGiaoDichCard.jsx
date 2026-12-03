import { Link } from 'react-router-dom';
import { formatArea, formatGiaRutGon } from '../../../utils/format';
import { EMPTY_VALUE } from '../constants/giaoDichOptions';
import { formatLoaiBds, formatMaVaTen, formatViTri } from '../utils/giaoDichFormat';
import styles from './GoiYGiaoDichCard.module.css';

const TEN_TIEU_CHI = {
  GIA: 'Giá',
  DIEN_TICH: 'Diện tích',
  VI_TRI: 'Vị trí',
};

/** One suggested pair (SRS 5.8.5): the buyer's approved demand and a property for sale. */
export default function GoiYGiaoDichCard({ item, onCreate }) {
  const { nhuCau, batDongSan: bds, diemPhuHop, lyDo } = item;
  const khachMua = nhuCau?.khachMua;
  const chuSoHuu = bds?.chuSoHuu;
  const thongTinBds = [
    formatLoaiBds(bds?.loaiBds),
    formatViTri(bds?.viTri),
    formatArea(bds?.dienTich),
    formatGiaRutGon(bds?.gia),
  ].filter((part) => part && part !== EMPTY_VALUE);

  return (
    <article className={styles.card} aria-label={`Gợi ý ${nhuCau?.maNc} và ${bds?.maBds}`}>
      <div className={styles.main}>
        <div className={styles.section}>
          <span
            className={styles.caption}
          >{`Khách mua · Nhu cầu ${nhuCau?.maNc ?? EMPTY_VALUE}`}</span>
          {khachMua ? (
            <Link className={styles.title} to={`/admin/khach-hang/${khachMua.id}`}>
              {formatMaVaTen(khachMua.maKh, khachMua.hoTen)}
            </Link>
          ) : (
            <span className={styles.title}>{EMPTY_VALUE}</span>
          )}
        </div>

        <div className={styles.section}>
          <span className={styles.caption}>Bất động sản</span>
          <Link className={styles.title} to={`/bat-dong-san/${bds.id}`}>
            {bds.diaChi ? `${bds.maBds} · ${bds.diaChi}` : bds.maBds}
          </Link>
          <span className={styles.meta}>
            {[
              ...thongTinBds,
              chuSoHuu ? `Chủ sở hữu: ${formatMaVaTen(chuSoHuu.maKh, chuSoHuu.hoTen)}` : '',
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </div>

        {Array.isArray(lyDo) && lyDo.length > 0 && (
          <ul className={styles.reasons} aria-label="Lý do phù hợp">
            {lyDo.map((ly) => (
              <li key={ly.tieuChi} className={styles.reason}>
                <span className={styles.reasonName}>{TEN_TIEU_CHI[ly.tieuChi] ?? ly.tieuChi}</span>
                <span className={styles.reasonText}>{ly.moTa}</span>
                <span className={styles.reasonScore}>{`${ly.diem}/${ly.diemToiDa}`}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.side}>
        <span className={styles.score} aria-label={`Điểm phù hợp ${diemPhuHop} trên 100`}>
          <strong>{diemPhuHop}</strong>/100
        </span>
        <button type="button" className={styles.createButton} onClick={() => onCreate(item)}>
          Tạo giao dịch
        </button>
      </div>
    </article>
  );
}
