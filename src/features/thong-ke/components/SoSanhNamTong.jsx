import { formatCurrency, formatNumber } from '../../../utils/format';
import { getXuHuong } from '../utils/thongKeFormat';
import styles from './ThongKeSection.module.css';

function ChenhLech({ value }) {
  const xuHuong = getXuHuong(value);
  if (!xuHuong) {
    return <span>Chưa có dữ liệu</span>;
  }
  return (
    <span className={styles.trend}>
      {xuHuong.arrow && <span className={styles[xuHuong.tone]}>{`${xuHuong.arrow} `}</span>}
      {xuHuong.percent}
    </span>
  );
}

export default function SoSanhNamTong({ data, namA, namB }) {
  const rows = [
    {
      key: 'soGiaoDich',
      label: 'Số giao dịch',
      a: formatNumber(data.tongA?.soGiaoDichThanhCong) || '0',
      b: formatNumber(data.tongB?.soGiaoDichThanhCong) || '0',
      phanTram: data.phanTramSoGiaoDich,
    },
    {
      key: 'thuNhap',
      label: 'Thu nhập',
      a: formatCurrency(data.tongA?.tongThuNhap) || '0 đ',
      b: formatCurrency(data.tongB?.tongThuNhap) || '0 đ',
      phanTram: data.phanTramThuNhap,
    },
  ];

  return (
    <div className={styles.scroller}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Tổng</th>
            <th scope="col" className={styles.alignRight}>{`Năm ${namA}`}</th>
            <th scope="col" className={styles.alignRight}>{`Năm ${namB}`}</th>
            <th scope="col" className={styles.alignRight}>
              {`Chênh lệch so với ${namB}`}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              <th scope="row">{row.label}</th>
              <td className={styles.alignRight}>{row.a}</td>
              <td className={styles.alignRight}>{row.b}</td>
              <td className={styles.alignRight}>
                <ChenhLech value={row.phanTram} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
