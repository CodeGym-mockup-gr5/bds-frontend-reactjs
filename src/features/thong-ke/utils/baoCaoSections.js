import { formatCurrency, formatDate, formatPercent } from '../../../utils/format';
import { getPeriodLabel, getXuHuong } from './thongKeFormat';

const NO_PREVIOUS = 'Chưa có dữ liệu kỳ trước';

function xuHuongText(value) {
  return getXuHuong(value)?.text ?? NO_PREVIOUS;
}

function toNumber(value) {
  return Number(value) || 0;
}

export function tongQuanSection(nam, thang, tongQuan) {
  const kyTruoc = tongQuan.kyTruoc ?? {};
  return {
    title: `Tổng quan ${getPeriodLabel(nam, thang)}`,
    rows: [
      ['Chỉ số', 'Kỳ này', 'Kỳ trước', 'Thay đổi'],
      [
        'Số giao dịch thành công',
        toNumber(tongQuan.soGiaoDichThanhCong),
        toNumber(kyTruoc.soGiaoDichThanhCong),
        xuHuongText(tongQuan.phanTramSoGiaoDich),
      ],
      [
        'Tổng thu nhập',
        formatCurrency(tongQuan.tongThuNhap ?? 0),
        formatCurrency(kyTruoc.tongThuNhap ?? 0),
        xuHuongText(tongQuan.phanTramThuNhap),
      ],
    ],
  };
}

export function soSanhNamSection(data) {
  const { namA, namB } = data;
  const theoThang = Array.isArray(data.theoThang) ? data.theoThang : [];
  return {
    title: `So sánh năm ${namA} và năm ${namB}`,
    rows: [
      [
        'Tháng',
        `Số giao dịch ${namA}`,
        `Số giao dịch ${namB}`,
        `Thu nhập ${namA}`,
        `Thu nhập ${namB}`,
      ],
      ...theoThang.map((item) => [
        `Tháng ${item.thang}`,
        toNumber(item.soGiaoDichA),
        toNumber(item.soGiaoDichB),
        formatCurrency(item.thuNhapA ?? 0),
        formatCurrency(item.thuNhapB ?? 0),
      ]),
      [
        'Tổng',
        toNumber(data.tongA?.soGiaoDichThanhCong),
        toNumber(data.tongB?.soGiaoDichThanhCong),
        formatCurrency(data.tongA?.tongThuNhap ?? 0),
        formatCurrency(data.tongB?.tongThuNhap ?? 0),
      ],
      [
        `Chênh lệch ${namA} so với ${namB}`,
        xuHuongText(data.phanTramSoGiaoDich),
        '',
        xuHuongText(data.phanTramThuNhap),
        '',
      ],
    ],
  };
}

export function nhanVienSection(nam, thang, items) {
  return {
    title: `Doanh số theo nhân viên ${getPeriodLabel(nam, thang)}`,
    rows: [
      ['Hạng', 'Mã NV', 'Họ tên', 'Số giao dịch', 'Tổng giá trị', 'Thu nhập'],
      ...items.map((item, index) => [
        index + 1,
        item.maNv,
        item.hoTen,
        toNumber(item.soGiaoDichThanhCong),
        formatCurrency(item.tongGiaTri ?? 0),
        formatCurrency(item.tongThuNhap ?? 0),
      ]),
    ],
  };
}

export function chiTietSection(nam, thang, items) {
  return {
    title: `Chi tiết giao dịch ${getPeriodLabel(nam, thang)}`,
    rows: [
      ['Mã GD', 'Ngày', 'Vị trí BĐS', 'Địa chỉ', 'Giá cả', 'Hoa hồng', 'Lợi nhuận'],
      ...items.map((item) => [
        item.maGiaoDich,
        formatDate(item.ngayGiaoDich),
        item.viTriBds,
        item.diaChi,
        formatCurrency(item.giaCa ?? 0),
        formatPercent(item.tyLeHoaHong),
        formatCurrency(item.loiNhuan ?? 0),
      ]),
    ],
  };
}
