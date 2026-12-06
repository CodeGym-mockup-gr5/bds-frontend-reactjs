import { Link } from 'react-router-dom';
import { formatArea, formatCurrency } from '../../../utils/format';
import DiemPhuHop from '../../khach-hang/components/DiemPhuHop';
import { EMPTY_VALUE } from '../constants/giaoDichOptions';
import { formatLoaiBds, formatMaVaTen, formatViTri } from '../utils/giaoDichFormat';
import styles from './GoiYGiaoDichCard.module.css';

export default function GoiYGiaoDichCard({ item, onCreate }) {
  const { nhuCau, batDongSan: bds, diemPhuHop, lyDo } = item;
  const khachMua = nhuCau?.khachMua;
  const chuSoHuu = bds?.chuSoHuu;
  const thongTinBds = [
    formatLoaiBds(bds?.loaiBds),
    formatViTri(bds?.viTri),
    formatArea(bds?.dienTich),
    formatCurrency(bds?.gia),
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

        <div className={styles.match}>
          <DiemPhuHop diemPhuHop={diemPhuHop} lyDo={lyDo} />
        </div>
      </div>

      <div className={styles.side}>
        <button type="button" className={styles.createButton} onClick={() => onCreate(item)}>
          Tạo giao dịch
        </button>
      </div>
    </article>
  );
}
