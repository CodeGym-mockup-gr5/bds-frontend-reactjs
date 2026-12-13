import { useId } from 'react';
import fieldStyles from '../../thong-bao/components/FormField.module.css';
import ThongBaoEditor from '../../thong-bao/components/ThongBaoEditor';
import { MO_TA_NGAN_MAX_LENGTH } from '../utils/duAnValidation';
import DuAnField from './DuAnField';
import DuAnFormSection from './DuAnFormSection';

export default function DuAnMoTaSection({ form, upload, disabled }) {
  const editorId = useId();
  const labelId = `${editorId}-label`;

  return (
    <DuAnFormSection title="Mô tả" grid={false}>
      <DuAnField
        form={form}
        disabled={disabled}
        label="Mô tả ngắn"
        name="moTaNgan"
        as="textarea"
        maxLength={MO_TA_NGAN_MAX_LENGTH}
      />
      <div className={fieldStyles.field}>
        <span id={labelId} className={fieldStyles.label}>
          Nội dung
        </span>
        <ThongBaoEditor
          labelId={labelId}
          errorId={`${editorId}-error`}
          initialValue={form.values.noiDung}
          error={form.errors.noiDung}
          disabled={disabled}
          upload={upload}
          onChange={(value) => form.changeField('noiDung', value)}
          onBlur={() => {}}
        />
      </div>
    </DuAnFormSection>
  );
}
