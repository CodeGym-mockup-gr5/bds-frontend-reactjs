export function formatChucVu(tenChucVu, laAdmin = false) {
  if (laAdmin) return 'Quản trị viên';
  return tenChucVu || '';
}

export default formatChucVu;
