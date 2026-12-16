import { useId, useState } from 'react';
import Modal from '../../../components/Modal';
import useXuatBaoCao from '../hooks/useXuatBaoCao';
import styles from './ThongKeSection.module.css';
import modalStyles from './ThongKeXuatBaoCao.module.css';

function getMucBaoCao(periodLabel, namA, namB) {
  return [
    { value: 'tongQuan', label: `Tổng quan ${periodLabel}` },
    { value: 'soSanhNam', label: `So sánh theo năm (${namA} và ${namB})` },
    { value: 'nhanVien', label: 'Doanh số theo nhân viên' },
    { value: 'chiTiet', label: 'Chi tiết giao dịch' },
  ];
}

export default function ThongKeXuatBaoCao({ periodLabel, disabled, ...params }) {
  const idPrefix = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const { xuat, isExporting } = useXuatBaoCao(params);
  const mucBaoCao = getMucBaoCao(periodLabel, params.namA, params.namB);

  const toggle = (value) =>
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );

  const close = () => {
    if (!isExporting) setIsOpen(false);
  };

  const handleExport = async () => {
    const ordered = mucBaoCao.map((muc) => muc.value).filter((value) => selected.includes(value));
    if (await xuat(ordered)) setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={styles.primaryButton}
        onClick={() => setIsOpen(true)}
        disabled={disabled}
      >
        Xuất báo cáo
      </button>
      <Modal
        isOpen={isOpen}
        onClose={isExporting ? undefined : close}
        closeOnBackdropClick={false}
        title="Xuất báo cáo"
        footer={
          <div className={modalStyles.actions}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={close}
              disabled={isExporting}
            >
              Hủy
            </button>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={handleExport}
              disabled={isExporting || selected.length === 0}
              aria-busy={isExporting}
            >
              {isExporting ? 'Đang xuất...' : 'Xuất'}
            </button>
          </div>
        }
      >
        <fieldset className={modalStyles.fieldset} disabled={isExporting}>
          <legend className={modalStyles.legend}>Chọn mục đưa vào file CSV</legend>
          {mucBaoCao.map((muc) => (
            <label
              key={muc.value}
              htmlFor={`${idPrefix}-${muc.value}`}
              className={modalStyles.option}
            >
              <input
                id={`${idPrefix}-${muc.value}`}
                type="checkbox"
                className={modalStyles.checkbox}
                checked={selected.includes(muc.value)}
                onChange={() => toggle(muc.value)}
              />
              <span>{muc.label}</span>
            </label>
          ))}
        </fieldset>
      </Modal>
    </>
  );
}
