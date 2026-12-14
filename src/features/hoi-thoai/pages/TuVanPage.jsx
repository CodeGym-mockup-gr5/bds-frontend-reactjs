import { useState } from 'react';
import { Link } from 'react-router-dom';
import GiaoDichFormModal from '../../giao-dich/components/GiaoDichFormModal';
import HoiThoaiInbox from '../components/HoiThoaiInbox';
import styles from './HoiThoaiPage.module.css';

function toPrefill({ batDongSan, chuSoHuu, khachHang }) {
  return {
    bds: {
      id: batDongSan.id,
      maBds: batDongSan.maBds,
      khachHangId: chuSoHuu?.id ?? null,
      maKh: chuSoHuu?.maKh ?? '',
      tenChuSoHuu: chuSoHuu?.hoTen ?? '',
    },
    khMua: khachHang ?? null,
  };
}

export default function TuVanPage() {
  const [prefill, setPrefill] = useState(null);

  const renderHeader = (hoiThoai) => (
    <div className={styles.headerInfo}>
      <Link to={`/bat-dong-san/${hoiThoai.batDongSan.id}`} className={styles.link}>
        {hoiThoai.batDongSan.maBds}
      </Link>
      {hoiThoai.khachHang && (
        <Link to={`/admin/khach-hang/${hoiThoai.khachHang.id}`} className={styles.link}>
          {`${hoiThoai.khachHang.maKh} · ${hoiThoai.khachHang.hoTen}`}
        </Link>
      )}
      {hoiThoai.batDongSan.tinhTrang === 'CO_SAN' && (
        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => setPrefill(toPrefill(hoiThoai))}
        >
          Tạo giao dịch
        </button>
      )}
    </div>
  );

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Tư vấn khách hàng</h1>
      <HoiThoaiInbox laNoiBo renderHeader={renderHeader} />
      <GiaoDichFormModal
        isOpen={Boolean(prefill)}
        prefill={prefill}
        onClose={() => setPrefill(null)}
        onSaved={() => setPrefill(null)}
      />
    </div>
  );
}
