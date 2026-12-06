import { useId } from 'react';
import Icon from '../../../components/Icon';
import TextField from '../../bat-dong-san/components/TextField';
import useDigitCaret from '../../bat-dong-san/hooks/useDigitCaret';
import { KHOANG_GIA_PRESETS } from '../constants/nhuCauOptions';
import { formatPriceDigits, toPriceDigits } from '../utils/nhuCauFormValidation';
import styles from './NhuCauFormModal.module.css';

function PriceInput({ name, label, placeholder, form }) {
  const caret = useDigitCaret();

  const handleChange = (fieldName, rawValue) => {
    caret.captureCaret();
    form.change(fieldName, toPriceDigits(rawValue));
  };

  return (
    <TextField
      name={name}
      label={label}
      required
      inputMode="numeric"
      placeholder={placeholder}
      suffix="VNĐ"
      value={formatPriceDigits(form.values[name])}
      error={form.errors[name]}
      inputRef={caret.inputRef}
      onChange={handleChange}
      onBlur={form.blur}
    />
  );
}

export default function KhoangGiaFields({ form }) {
  const labelId = useId();

  return (
    <div className={styles.group}>
      <span id={labelId} className={styles.groupLabel}>
        Chọn nhanh khoảng giá
      </span>
      <div className={styles.chips} role="group" aria-labelledby={labelId}>
        {KHOANG_GIA_PRESETS.map((preset) => {
          const isSelected = preset.key === form.presetKey;
          return (
            <button
              key={preset.key}
              type="button"
              className={isSelected ? `${styles.chip} ${styles.chipSelected}` : styles.chip}
              aria-pressed={isSelected}
              onClick={() => form.selectPreset(preset)}
            >
              {isSelected && <Icon name="check" className={styles.chipIcon} />}
              {preset.label}
            </button>
          );
        })}
      </div>
      <div className={styles.twoColumns}>
        <PriceInput
          name="giaMin"
          label="Giá tối thiểu"
          placeholder="VD: 3.000.000.000"
          form={form}
        />
        <PriceInput name="giaMax" label="Giá tối đa" placeholder="VD: 5.000.000.000" form={form} />
      </div>
    </div>
  );
}
