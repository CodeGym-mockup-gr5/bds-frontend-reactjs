import { useId } from 'react';
import Icon from '../../../components/Icon';
import { LOAI_BDS_FILTER_OPTIONS, VI_TRI_FILTER_OPTIONS } from '../constants/nhuCauOptions';
import { SearchIcon, WarningIcon } from './NhuCauIcons';
import styles from './NhuCauFilterCard.module.css';

function FilterSelect({ id, label, name, value, options, onChange }) {
  return (
    <label htmlFor={id} className={styles.field}>
      <span className={styles.label}>{label}</span>
      <select
        id={id}
        name={name}
        value={value}
        className={styles.control}
        onChange={(event) => onChange(name, event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value || 'all'} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function NhuCauFilterCard({
  filter,
  dienTichError = '',
  showKeyword = false,
  outlineSubmit = false,
  onChange,
  onSubmit,
  onReset = undefined,
}) {
  const baseId = useId();
  const keywordId = `${baseId}-tu-khoa`;
  const dienTichId = `${baseId}-dien-tich`;
  const errorId = `${dienTichId}-error`;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      className={showKeyword ? `${styles.card} ${styles.cardWithKeyword}` : styles.card}
      role="search"
      aria-label="Lọc nhu cầu"
      onSubmit={handleSubmit}
      noValidate
    >
      {showKeyword && (
        <label htmlFor={keywordId} className={styles.field}>
          <span className={styles.label}>Mã NC hoặc mã KH</span>
          <input
            id={keywordId}
            name="q"
            type="text"
            placeholder="VD: NC001, KH001"
            value={filter.q}
            className={styles.control}
            onChange={(event) => onChange('q', event.target.value)}
          />
        </label>
      )}
      <FilterSelect
        id={`${baseId}-loai-bds`}
        label="Loại bất động sản"
        name="loaiBds"
        value={filter.loaiBds}
        options={LOAI_BDS_FILTER_OPTIONS}
        onChange={onChange}
      />
      <FilterSelect
        id={`${baseId}-vi-tri`}
        label="Vị trí"
        name="viTri"
        value={filter.viTri}
        options={VI_TRI_FILTER_OPTIONS}
        onChange={onChange}
      />
      <div className={styles.field}>
        <label htmlFor={dienTichId} className={styles.field}>
          <span className={styles.label}>Diện tích</span>
          <span className={styles.inputWrapper}>
            <input
              id={dienTichId}
              name="dienTich"
              type="text"
              inputMode="decimal"
              placeholder="VD: 80"
              value={filter.dienTich}
              className={`${styles.control} ${styles.inputWithSuffix} ${
                dienTichError ? styles.controlError : ''
              }`}
              aria-invalid={Boolean(dienTichError)}
              aria-describedby={dienTichError ? errorId : undefined}
              onChange={(event) => onChange('dienTich', event.target.value)}
            />
            <span className={styles.suffix} aria-hidden="true">
              m²
            </span>
          </span>
        </label>
        {dienTichError && (
          <span id={errorId} className={styles.errorText} role="alert">
            <WarningIcon className={styles.errorIcon} />
            {dienTichError}
          </span>
        )}
      </div>
      <div className={styles.actions}>
        <button
          type="submit"
          className={
            outlineSubmit ? `${styles.submitButton} ${styles.submitOutline}` : styles.submitButton
          }
        >
          <SearchIcon className={styles.buttonIcon} />
          Tìm kiếm
        </button>
        {onReset && (
          <button type="button" className={styles.resetButton} onClick={onReset}>
            <Icon name="reset" className={styles.buttonIcon} />
            Đặt lại
          </button>
        )}
      </div>
    </form>
  );
}
