import { formatMillionVnd, formatNumber } from '../../../utils/format';
import { getKyTruocLabel, getPeriodLabel, getXuHuong } from '../utils/thongKeFormat';
import styles from './ThongKeKpiGrid.module.css';

function getCountCaption(nam, thang, count, isLoading, isError) {
  if (isError) {
    return 'Chưa tải được dữ liệu';
  }
  if (isLoading) {
    return 'Đang cập nhật số liệu';
  }
  const periodLabel = getPeriodLabel(nam, thang);
  if (count <= 0) {
    return `Chưa có giao dịch thành công trong ${periodLabel}`;
  }
  return `Giao dịch thành công trong ${periodLabel}`;
}

function getIncomeCaption(nam, thang, count, isLoading, isError) {
  if (isError) {
    return 'Chưa tải được dữ liệu';
  }
  if (isLoading) {
    return 'Đang cập nhật số liệu';
  }
  if (count <= 0) {
    return 'Triệu đồng · Chưa phát sinh thu nhập';
  }
  return `Triệu đồng · Tổng lợi nhuận trong ${getPeriodLabel(nam, thang)}`;
}

function XuHuong({ value, thang }) {
  const xuHuong = getXuHuong(value);
  if (!xuHuong) {
    return <p className={styles.trend}>Chưa có dữ liệu kỳ trước</p>;
  }
  return (
    <p className={styles.trend}>
      {xuHuong.arrow && <span className={styles[xuHuong.tone]}>{`${xuHuong.arrow} `}</span>}
      {`${xuHuong.percent} so với ${getKyTruocLabel(thang)}`}
    </p>
  );
}

export default function ThongKeKpiGrid({
  nam,
  thang,
  soGiaoDichThanhCong,
  tongThuNhap,
  phanTramSoGiaoDich,
  phanTramThuNhap,
  isLoading,
  isFetching,
  isError,
}) {
  const showPlaceholder = isLoading || isError;
  const countDisplay = showPlaceholder ? '—' : formatNumber(soGiaoDichThanhCong) || '0';
  const incomeDisplay = showPlaceholder ? '—' : formatMillionVnd(tongThuNhap);
  const cardClass = isFetching ? `${styles.card} ${styles.cardUpdating}` : styles.card;

  return (
    <section className={styles.grid} aria-label="Chỉ số tổng quan">
      <article className={cardClass}>
        <p className={styles.label}>Số giao dịch thành công</p>
        <p className={styles.valueNeutral}>{countDisplay}</p>
        <p className={styles.caption}>
          {getCountCaption(nam, thang, soGiaoDichThanhCong, isLoading, isError)}
        </p>
        {!showPlaceholder && <XuHuong value={phanTramSoGiaoDich} thang={thang} />}
      </article>

      <article className={cardClass}>
        <p className={styles.label}>Tổng thu nhập</p>
        <p className={styles.valuePrimary}>{incomeDisplay}</p>
        <p className={styles.caption}>
          {getIncomeCaption(nam, thang, soGiaoDichThanhCong, isLoading, isError)}
        </p>
        {!showPlaceholder && <XuHuong value={phanTramThuNhap} thang={thang} />}
      </article>
    </section>
  );
}
