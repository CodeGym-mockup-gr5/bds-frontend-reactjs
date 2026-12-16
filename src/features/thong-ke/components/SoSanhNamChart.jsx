import { formatCurrency, formatNumber } from '../../../utils/format';
import { THANG_TRONG_NAM } from '../constants/thongKeOptions';
import styles from './SoSanhNamChart.module.css';

const METRIC = {
  soGiaoDich: {
    keyA: 'soGiaoDichA',
    keyB: 'soGiaoDichB',
    unit: 'Đơn vị: giao dịch',
    format: (value) => `${formatNumber(value) || '0'} giao dịch`,
  },
  thuNhap: {
    keyA: 'thuNhapA',
    keyB: 'thuNhapB',
    unit: 'Đơn vị: đồng',
    format: (value) => formatCurrency(value) || '0 đ',
  },
};

function toMonths(theoThang, metric) {
  const map = new Map(
    (Array.isArray(theoThang) ? theoThang : []).map((item) => [Number(item.thang), item]),
  );
  return THANG_TRONG_NAM.map((thang) => ({
    thang,
    a: Number(map.get(thang)?.[metric.keyA]) || 0,
    b: Number(map.get(thang)?.[metric.keyB]) || 0,
  }));
}

function barHeight(value, max) {
  return value > 0 ? `${Math.max((value / max) * 100, 2)}%` : '0';
}

export default function SoSanhNamChart({ data, namA, namB, chiSo }) {
  const metric = METRIC[chiSo];
  const months = toMonths(data.theoThang, metric);
  const max = Math.max(1, ...months.flatMap((item) => [item.a, item.b]));

  return (
    <div className={styles.wrapper}>
      <div className={styles.legendRow}>
        <span className={styles.unit}>{metric.unit}</span>
        <ul className={styles.legend}>
          <li className={styles.legendItem}>
            <span className={`${styles.swatch} ${styles.seriesA}`} aria-hidden="true" />
            {`Năm ${namA}`}
          </li>
          <li className={styles.legendItem}>
            <span className={`${styles.swatch} ${styles.seriesB}`} aria-hidden="true" />
            {`Năm ${namB}`}
          </li>
        </ul>
      </div>
      <div className={styles.plot}>
        <div className={styles.gridLines} aria-hidden="true">
          <span className={styles.gridLine} />
          <span className={styles.gridLine} />
          <span className={styles.gridLine} />
          <span className={styles.gridLine} />
        </div>
        <ol className={styles.groups}>
          {months.map((item) => {
            const moTa = `Tháng ${item.thang}: năm ${namA} ${metric.format(item.a)}, năm ${namB} ${metric.format(item.b)}`;
            return (
              <li key={item.thang} className={styles.group} title={moTa} aria-label={moTa}>
                <span className={styles.track} aria-hidden="true">
                  <span
                    className={`${styles.bar} ${styles.seriesA}`}
                    style={{ height: barHeight(item.a, max) }}
                  />
                  <span
                    className={`${styles.bar} ${styles.seriesB}`}
                    style={{ height: barHeight(item.b, max) }}
                  />
                </span>
                <span className={styles.month} aria-hidden="true">
                  {`T${item.thang}`}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
