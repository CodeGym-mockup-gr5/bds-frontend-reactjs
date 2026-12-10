import { useId } from 'react';
import { uploadHinhAnhDuAn } from '../../../api/duAnApi';
import Icon from '../../../components/Icon';
import BanDoChonViTri from '../../bat-dong-san/components/BanDoChonViTri';
import { VI_TRI_OPTIONS } from '../../bat-dong-san/constants/batDongSanOptions';
import buttonStyles from '../../thong-bao/components/ThongBaoFormModal.module.css';
import useTaiAnhThongBao from '../../thong-bao/hooks/useTaiAnhThongBao';
import { LOAI_HINH_OPTIONS, TINH_TRANG_DU_AN_OPTIONS } from '../constants/duAnOptions';
import useDuAnForm from '../hooks/useDuAnForm';
import useDuAnImages from '../hooks/useDuAnImages';
import DuAnField from './DuAnField';
import DuAnFormSection from './DuAnFormSection';
import DuAnImageField from './DuAnImageField';
import DuAnMoTaSection from './DuAnMoTaSection';
import styles from './DuAnForm.module.css';

export default function DuAnForm({ initialValues, mutation, onSuccess, onError, onCancel }) {
  const noiBatId = useId();
  const form = useDuAnForm({ initialValues, mutation, onSuccess, onError });
  const images = useDuAnImages(form);
  const editorUpload = useTaiAnhThongBao(uploadHinhAnhDuAn);
  const isSaving = mutation.isPending;
  const isBusy = isSaving || images.isUploading || editorUpload.isUploading;
  const coordinateError = form.errors.viDo || form.errors.kinhDo;

  const handleSubmit = (event) => {
    event.preventDefault();
    form.submit();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <DuAnFormSection title="Thông tin chung">
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Tên dự án"
          name="ten"
          required
          maxLength={150}
          className={styles.full}
        />
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Loại hình"
          name="loaiHinh"
          as="select"
          options={LOAI_HINH_OPTIONS}
          required
        />
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Tình trạng"
          name="tinhTrang"
          as="select"
          options={TINH_TRANG_DU_AN_OPTIONS}
          required
        />
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Chủ đầu tư"
          name="chuDauTu"
          maxLength={150}
        />
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Năm bàn giao"
          name="namBanGiao"
          type="number"
          placeholder="VD: 2027"
        />
        <label htmlFor={noiBatId} className={`${styles.checkbox} ${styles.full}`}>
          <input
            id={noiBatId}
            type="checkbox"
            checked={form.values.noiBat}
            disabled={isSaving}
            onChange={(event) => form.changeField('noiBat', event.target.checked)}
          />
          Đánh dấu dự án nổi bật
        </label>
      </DuAnFormSection>

      <DuAnFormSection title="Vị trí">
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Địa chỉ"
          name="diaChi"
          required
          maxLength={255}
          className={styles.full}
        />
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Vị trí"
          name="viTri"
          as="select"
          options={VI_TRI_OPTIONS}
          required
        />
        <div className={styles.full}>
          <BanDoChonViTri
            diaChi={form.values.diaChi}
            viDo={form.values.viDo}
            kinhDo={form.values.kinhDo}
            error={coordinateError}
            disabled={isSaving}
            onChangeCoordinates={(viDo, kinhDo) => {
              form.changeField('viDo', viDo);
              form.changeField('kinhDo', kinhDo);
            }}
          />
        </div>
      </DuAnFormSection>

      <DuAnFormSection title="Quy mô">
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Tổng diện tích (ha)"
          name="tongDienTich"
          type="number"
        />
        <DuAnField form={form} disabled={isSaving} label="Số block" name="soBlock" type="number" />
        <DuAnField form={form} disabled={isSaving} label="Số tầng" name="soTang" type="number" />
        <DuAnField form={form} disabled={isSaving} label="Số căn" name="soCan" type="number" />
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Diện tích căn từ (m²)"
          name="dienTichTu"
          type="number"
        />
        <DuAnField
          form={form}
          disabled={isSaving}
          label="Diện tích căn đến (m²)"
          name="dienTichDen"
          type="number"
        />
      </DuAnFormSection>

      <DuAnMoTaSection form={form} upload={editorUpload} disabled={isSaving} />

      <DuAnFormSection title="Hình ảnh" grid={false}>
        <DuAnImageField images={images} error={form.errors.hinhAnh} disabled={isSaving} />
      </DuAnFormSection>

      <div className={buttonStyles.actions}>
        <button type="submit" className={buttonStyles.primaryButton} disabled={isBusy}>
          <Icon name="check" />
          {isSaving ? 'Đang lưu...' : 'Lưu dự án'}
        </button>
        <button
          type="button"
          className={buttonStyles.secondaryButton}
          onClick={onCancel}
          disabled={isSaving}
        >
          <Icon name="close" />
          Hủy
        </button>
      </div>
    </form>
  );
}
