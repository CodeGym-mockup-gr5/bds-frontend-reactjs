import styles from './ThongKeFormulaNote.module.css';

export default function ThongKeFormulaNote({ thang }) {
  const periodSummary =
    thang !== null
      ? 'Tổng thu nhập tháng = Tổng lợi nhuận của các giao dịch thành công trong tháng đó.'
      : 'Tổng thu nhập năm = Tổng lợi nhuận của các giao dịch thành công thuộc năm đã chọn.';

  return (
    <aside className={styles.card} aria-label="Cách tính thu nhập">
      <h2 className={styles.title}>Cách tính thu nhập</h2>
      <p className={styles.line}>
        Lợi nhuận = Số tiền × Tỷ lệ hoa hồng. Ví dụ: 3.200 triệu × 2% = 64 triệu đồng.
      </p>
      <p className={styles.line}>{periodSummary}</p>
      <p className={styles.caption}>
        Giá gốc lưu bằng VNĐ. Giá/m² là thông tin phụ, tự tính từ giá và diện tích, không dùng để
        tính thu nhập.
      </p>
    </aside>
  );
}
