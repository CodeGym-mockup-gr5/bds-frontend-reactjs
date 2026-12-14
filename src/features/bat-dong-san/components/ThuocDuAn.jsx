import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import FieldError from '../../../components/FieldError';
import Modal from '../../../components/Modal';
import useCurrentUser from '../../../hooks/useCurrentUser';
import useGanDuAn from '../hooks/useGanDuAn';
import formStyles from './DangTinForm.module.css';
import styles from './ThuocDuAn.module.css';

const NONE_VALUE = '';

function GanDuAnModal({ batDongSan, isOpen, onClose }) {
  const selectId = useId();
  const errorId = `${selectId}-error`;
  const [value, setValue] = useState(batDongSan.duAn ? String(batDongSan.duAn.id) : NONE_VALUE);
  const gan = useGanDuAn({ batDongSanId: batDongSan.id, isOpen, onSaved: onClose });
  const isEmpty = !gan.isLoadingOptions && gan.options.length === 0;

  const handleSave = () => {
    if (!gan.isSaving) gan.save(value === NONE_VALUE ? null : Number(value));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={gan.isSaving ? null : onClose}
      closeOnBackdropClick={!gan.isSaving}
      title={batDongSan.duAn ? 'Đổi dự án' : 'Gắn dự án'}
      maxWidth="460px"
      footer={
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onClose}
            disabled={gan.isSaving}
          >
            Hủy
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={handleSave}
            disabled={gan.isSaving || gan.isLoadingOptions}
          >
            {gan.isSaving ? 'Đang lưu...' : 'Lưu'}
          </button>
        </div>
      }
    >
      <div className={formStyles.field}>
        <label htmlFor={selectId} className={formStyles.labelBlock}>
          <span className={formStyles.label}>Dự án</span>
          <select
            id={selectId}
            value={value}
            disabled={gan.isSaving || gan.isLoadingOptions}
            aria-invalid={Boolean(gan.fieldError)}
            aria-describedby={gan.fieldError ? errorId : undefined}
            className={[
              formStyles.input,
              formStyles.select,
              gan.fieldError && formStyles.inputError,
            ]
              .filter(Boolean)
              .join(' ')}
            onChange={(event) => setValue(event.target.value)}
          >
            <option value={NONE_VALUE}>Không thuộc dự án</option>
            {gan.options.map((duAn) => (
              <option key={duAn.id} value={String(duAn.id)}>
                {duAn.ten}
              </option>
            ))}
          </select>
        </label>
        <FieldError id={errorId} message={gan.fieldError} />
        {gan.isLoadingOptions && <p className={styles.hint}>Đang tải danh sách dự án...</p>}
        {gan.isOptionsError && <p className={styles.hint}>Không tải được danh sách dự án.</p>}
        {isEmpty && !gan.isOptionsError && <p className={styles.hint}>Chưa có dự án nào</p>}
      </div>
    </Modal>
  );
}

export default function ThuocDuAn({ batDongSan }) {
  const { isAdmin } = useCurrentUser();
  const [isOpen, setIsOpen] = useState(false);
  const { duAn } = batDongSan;

  if (!duAn && !isAdmin) return null;

  return (
    <div className={styles.row}>
      {duAn && (
        <p className={styles.line}>
          Thuộc dự án:{' '}
          <Link to={`/du-an/${duAn.id}`} className={styles.link}>
            {duAn.ten}
          </Link>
        </p>
      )}
      {isAdmin && (
        <button type="button" className={styles.secondaryButton} onClick={() => setIsOpen(true)}>
          {duAn ? 'Đổi dự án' : 'Gắn dự án'}
        </button>
      )}
      {isOpen && <GanDuAnModal batDongSan={batDongSan} isOpen onClose={() => setIsOpen(false)} />}
    </div>
  );
}
