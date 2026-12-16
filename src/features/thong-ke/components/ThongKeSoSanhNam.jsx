import { useId, useState } from 'react';
import Icon from '../../../components/Icon';
import filterStyles from './ThongKeFilterCard.module.css';
import SoSanhNamChart from './SoSanhNamChart';
import SoSanhNamTong from './SoSanhNamTong';
import styles from './ThongKeSection.module.css';

const CHI_SO = [
  { value: 'soGiaoDich', label: 'Số giao dịch' },
  { value: 'thuNhap', label: 'Thu nhập' },
];

function YearSelect({ label, value, years, disabledYear, onChange }) {
  const id = useId();
  return (
    <label htmlFor={id} className={filterStyles.field}>
      <span className={filterStyles.label}>{label}</span>
      <div className={filterStyles.selectWrap}>
        <select
          id={id}
          className={filterStyles.select}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {years.map((year) => (
            <option key={year} value={year} disabled={year === disabledYear}>
              {year}
            </option>
          ))}
        </select>
        <span className={filterStyles.selectChevron} aria-hidden="true">
          <Icon name="chevronDown" size={16} />
        </span>
      </div>
    </label>
  );
}

function SoSanhNamBody({ soSanh, chiSo }) {
  if (soSanh.isError) {
    return (
      <div className={styles.state} role="alert">
        <p className={styles.stateText}>Không tải được dữ liệu so sánh.</p>
        <button type="button" className={styles.secondaryButton} onClick={() => soSanh.refetch()}>
          Thử lại
        </button>
      </div>
    );
  }
  if (soSanh.isLoading || !soSanh.data) {
    return (
      <p className={`${styles.state} ${styles.stateText}`} role="status">
        Đang tải dữ liệu so sánh...
      </p>
    );
  }
  return (
    <>
      <SoSanhNamChart data={soSanh.data} namA={soSanh.namA} namB={soSanh.namB} chiSo={chiSo} />
      <SoSanhNamTong data={soSanh.data} namA={soSanh.namA} namB={soSanh.namB} />
    </>
  );
}

export default function ThongKeSoSanhNam({ soSanh }) {
  const [chiSo, setChiSo] = useState(CHI_SO[0].value);
  const isUpdating = soSanh.isFetching && Boolean(soSanh.data);

  return (
    <section
      className={`${styles.card} ${isUpdating ? styles.cardUpdating : ''}`}
      aria-label="So sánh theo năm"
      aria-busy={soSanh.isFetching}
    >
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <h2 className={styles.title}>So sánh theo năm</h2>
          <p className={styles.subtitle}>12 tháng của hai năm đặt cạnh nhau</p>
        </div>
        <div className={styles.controls}>
          <YearSelect
            label="Năm"
            value={soSanh.namA}
            years={soSanh.years}
            disabledYear={soSanh.namB}
            onChange={soSanh.changeNamA}
          />
          <YearSelect
            label="So với năm"
            value={soSanh.namB}
            years={soSanh.years}
            disabledYear={soSanh.namA}
            onChange={soSanh.changeNamB}
          />
          <div className={styles.segmented} role="group" aria-label="Chỉ số hiển thị">
            {CHI_SO.map((item) => (
              <button
                key={item.value}
                type="button"
                className={styles.segment}
                aria-pressed={chiSo === item.value}
                onClick={() => setChiSo(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <SoSanhNamBody soSanh={soSanh} chiSo={chiSo} />
    </section>
  );
}
