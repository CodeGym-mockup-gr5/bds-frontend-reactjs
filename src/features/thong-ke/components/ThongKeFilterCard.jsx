import { useId } from 'react';
import Icon from '../../../components/Icon';
import { THANG_TRONG_NAM } from '../constants/thongKeOptions';
import { getPeriodLabel } from '../utils/thongKeFormat';
import styles from './ThongKeFilterCard.module.css';

function getStatusText(nam, thang, isLoading, isFetching, isError) {
  if (isError) {
    return 'Không thể cập nhật thống kê';
  }
  const periodLabel = getPeriodLabel(nam, thang);
  if (isLoading) {
    return `Đang tải thống kê ${periodLabel}...`;
  }
  if (isFetching) {
    return `Đang cập nhật thống kê ${periodLabel}...`;
  }
  return `Đang xem ${periodLabel}`;
}

export default function ThongKeFilterCard({
  nam,
  thang,
  yearOptions,
  isLoading,
  isFetching,
  isError,
  isCurrentMonthSelected,
  onYearChange,
  onMonthChange,
  onGoToCurrentMonth,
}) {
  const yearId = useId();
  const monthId = useId();
  const statusText = getStatusText(nam, thang, isLoading, isFetching, isError);
  const statusClass = isError ? `${styles.statusTitle} ${styles.statusError}` : styles.statusTitle;

  return (
    <section className={styles.card} aria-label="Bộ lọc thống kê">
      <div className={styles.controlsRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor={yearId} className={styles.field}>
            <span className={styles.label}>Năm</span>
            <div className={styles.selectWrap}>
              <select
                id={yearId}
                className={styles.select}
                value={nam}
                onChange={(event) => onYearChange(event.target.value)}
                disabled={isLoading}
              >
                {yearOptions.map((yearOption) => (
                  <option key={yearOption} value={yearOption}>
                    {yearOption}
                  </option>
                ))}
              </select>
              <span className={styles.selectChevron} aria-hidden="true">
                <Icon name="chevronDown" size={16} />
              </span>
            </div>
          </label>

          <label htmlFor={monthId} className={styles.field}>
            <span className={styles.label}>Tháng</span>
            <div className={styles.selectWrap}>
              <select
                id={monthId}
                className={styles.select}
                value={thang === null ? '' : String(thang)}
                onChange={(event) => onMonthChange(event.target.value)}
                disabled={isLoading}
              >
                <option value="">Cả năm</option>
                {THANG_TRONG_NAM.map((monthOption) => (
                  <option key={monthOption} value={monthOption}>
                    {`Tháng ${monthOption}`}
                  </option>
                ))}
              </select>
              <span className={styles.selectChevron} aria-hidden="true">
                <Icon name="chevronDown" size={16} />
              </span>
            </div>
          </label>

          <div className={styles.statusBlock} role="status" aria-live="polite">
            <p className={statusClass}>
              {isError && <Icon name="warning" size={16} />}
              <span>{statusText}</span>
            </p>
            <p className={styles.statusHint}>
              Chọn năm trước, sau đó chọn tháng hoặc &ldquo;Cả năm&rdquo;.
            </p>
          </div>
        </div>

        <button
          type="button"
          className={styles.currentMonthButton}
          onClick={onGoToCurrentMonth}
          disabled={isLoading || isCurrentMonthSelected}
        >
          Tháng hiện tại
        </button>
      </div>

      <p className={styles.metaNote}>Đơn vị tiền tệ: triệu đồng</p>
    </section>
  );
}
