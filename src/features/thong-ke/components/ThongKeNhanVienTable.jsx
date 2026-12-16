import { formatCurrency, formatNumber } from '../../../utils/format';
import { getPeriodLabel } from '../utils/thongKeFormat';
import styles from './ThongKeSection.module.css';

function NhanVienBody({ nhanVien }) {
  if (nhanVien.isError) {
    return (
      <div className={styles.state} role="alert">
        <p className={styles.stateText}>Không tải được doanh số theo nhân viên.</p>
        <button type="button" className={styles.secondaryButton} onClick={() => nhanVien.refetch()}>
          Thử lại
        </button>
      </div>
    );
  }
  if (nhanVien.isLoading) {
    return (
      <p className={`${styles.state} ${styles.stateText}`} role="status">
        Đang tải doanh số theo nhân viên...
      </p>
    );
  }
  if (nhanVien.items.length === 0) {
    return (
      <p className={`${styles.state} ${styles.stateText}`}>
        Không có giao dịch thành công trong kỳ này.
      </p>
    );
  }
  return (
    <div className={styles.scroller}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Hạng</th>
            <th scope="col">Mã NV</th>
            <th scope="col">Họ tên</th>
            <th scope="col" className={styles.alignRight}>
              Số giao dịch
            </th>
            <th scope="col" className={styles.alignRight}>
              Tổng giá trị
            </th>
            <th scope="col" className={styles.alignRight}>
              Thu nhập
            </th>
          </tr>
        </thead>
        <tbody>
          {nhanVien.items.map((item, index) => (
            <tr key={item.nhanVienId}>
              <td>{index + 1}</td>
              <td className={styles.codeCell}>{item.maNv}</td>
              <td>{item.hoTen}</td>
              <td className={styles.alignRight}>{formatNumber(item.soGiaoDichThanhCong) || '0'}</td>
              <td className={styles.alignRight}>{formatCurrency(item.tongGiaTri) || '0 đ'}</td>
              <td className={styles.alignRight}>{formatCurrency(item.tongThuNhap) || '0 đ'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ThongKeNhanVienTable({ nam, thang, nhanVien }) {
  const isUpdating = nhanVien.isFetching && !nhanVien.isLoading;
  return (
    <section
      className={`${styles.card} ${isUpdating ? styles.cardUpdating : ''}`}
      aria-label="Doanh số theo nhân viên"
      aria-busy={nhanVien.isFetching}
    >
      <div className={styles.headingGroup}>
        <h2 className={styles.title}>Doanh số theo nhân viên</h2>
        <p
          className={styles.subtitle}
        >{`Giao dịch thành công trong ${getPeriodLabel(nam, thang)}`}</p>
      </div>
      <NhanVienBody nhanVien={nhanVien} />
    </section>
  );
}
