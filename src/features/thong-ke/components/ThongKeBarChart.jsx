import Icon from '../../../components/Icon';
import { formatNumber } from '../../../utils/format';
import { THANG_TRONG_NAM } from '../constants/thongKeOptions';
import { getChartScaleMax, getChartYAxisTicks } from '../utils/thongKeFormat';
import styles from './ThongKeBarChart.module.css';

const SKELETON_HEIGHTS = [24, 42, 60, 78, 24, 42, 60, 78, 24, 42, 60, 78];

function getChartFooterText(nam, thang, items, totalInYear) {
  if (thang === null) {
    const formattedTotal = formatNumber(totalInYear) || '0';
    return `Hiển thị cả năm ${nam} · Tổng ${formattedTotal} giao dịch thành công.`;
  }
  const selectedItem = items.find((item) => item.thang === thang);
  const selectedCount = selectedItem ? selectedItem.soGiaoDichThanhCong : 0;
  if (selectedCount <= 0) {
    return `Tháng ${thang} đang được chọn · Chưa có giao dịch thành công trong tháng này.`;
  }
  const formattedCount = formatNumber(selectedCount) || '0';
  return `Tháng ${thang} đang được chọn · ${formattedCount} giao dịch thành công trong tháng ${thang}/${nam}.`;
}

export default function ThongKeBarChart({
  nam,
  thang,
  items,
  isLoading,
  isFetching,
  isError,
  onSelectMonth,
  onRetry,
}) {
  if (isError) {
    return (
      <section className={`${styles.card} ${styles.stateCard}`} role="alert">
        <span className={styles.errorIcon}>
          <Icon name="warning" size={28} />
        </span>
        <h2 className={styles.stateTitle}>Không thể tải dữ liệu thống kê</h2>
        <p className={styles.stateText}>
          Vui lòng kiểm tra kết nối và thử lại. Kỳ thống kê đã chọn vẫn được giữ nguyên.
        </p>
        <button type="button" className={styles.retryButton} onClick={onRetry}>
          Thử lại
        </button>
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className={styles.card} aria-busy="true" aria-label="Đang tải biểu đồ">
        <h2 className={styles.title}>Đang tải biểu đồ</h2>
        <div className={styles.skeletonBars} aria-hidden="true">
          {THANG_TRONG_NAM.map((month, index) => (
            <div key={month} className={styles.skeletonCol}>
              <div
                className={styles.skeletonBar}
                style={{ height: `${SKELETON_HEIGHTS[index]}%` }}
              />
            </div>
          ))}
        </div>
      </section>
    );
  }

  const counts = items.map((item) => item.soGiaoDichThanhCong);
  const totalInYear = counts.reduce((sum, value) => sum + value, 0);
  const scaleMax = getChartScaleMax(counts);
  const yTicks = getChartYAxisTicks(scaleMax);

  const handleBarClick = (clickedMonth) => {
    onSelectMonth(thang === clickedMonth ? '' : String(clickedMonth));
  };

  return (
    <section
      className={`${styles.card} ${isFetching ? styles.cardUpdating : ''}`}
      aria-label={`Biểu đồ số lượng giao dịch năm ${nam}`}
    >
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <h2 className={styles.title}>{`Số lượng giao dịch năm ${nam}`}</h2>
          <p className={styles.subtitle}>Số giao dịch · 12 tháng trong năm</p>
        </div>
        <span className={styles.legend}>Giao dịch thành công</span>
      </div>

      <div className={styles.chartBody}>
        <div className={styles.yAxis} aria-hidden="true">
          {yTicks.map((tick) => (
            <span key={tick} className={styles.yTick}>
              {tick}
            </span>
          ))}
        </div>

        <div className={styles.plotArea}>
          <div className={styles.gridLines} aria-hidden="true">
            {yTicks.map((tick) => (
              <span key={tick} className={styles.gridLine} />
            ))}
          </div>

          <div className={styles.barsRow}>
            {items.map((item) => {
              const count = item.soGiaoDichThanhCong;
              const isSelected = thang === item.thang;
              const isHighlighted = thang === null || isSelected;
              const heightPercent = count > 0 ? Math.max((count / scaleMax) * 100, 8) : 0;

              let barClass = styles.barMuted;
              if (count <= 0) {
                barClass = styles.barEmpty;
              } else if (isHighlighted) {
                barClass = styles.barActive;
              }

              return (
                <button
                  key={item.thang}
                  type="button"
                  className={styles.barButton}
                  onClick={() => handleBarClick(item.thang)}
                  aria-pressed={isSelected}
                  aria-label={`Tháng ${item.thang}/${nam}: ${count} giao dịch thành công`}
                >
                  <span
                    className={`${styles.valueLabel} ${isSelected ? styles.valueLabelActive : ''}`}
                  >
                    {count > 0 ? formatNumber(count) : '–'}
                  </span>
                  <span className={styles.barTrack}>
                    {count > 0 && (
                      <span
                        className={`${styles.bar} ${barClass}`}
                        style={{ height: `${heightPercent}%` }}
                      />
                    )}
                  </span>
                  <span
                    className={`${styles.monthLabel} ${isSelected ? styles.monthLabelActive : ''}`}
                  >
                    {`T${item.thang}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className={styles.footerText}>{getChartFooterText(nam, thang, items, totalInYear)}</p>
    </section>
  );
}
