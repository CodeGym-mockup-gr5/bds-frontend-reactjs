import axiosClient from './axiosClient';

export async function getProfileKhachHang() {
  const response = await axiosClient.get('/khach-hang/profile');
  return response.data;
}

export async function updateProfileKhachHang(payload) {
  const response = await axiosClient.put('/khach-hang/profile', payload);
  return response.data;
}

export async function yeuCauDangTinBan() {
  const response = await axiosClient.post('/khach-hang/me/yeu-cau-dang-tin');
  return response.data;
}

export async function getDanhSachKhachHang(params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== '' && value !== null && value !== undefined,
    ),
  );
  const response = await axiosClient.get('/khach-hang', { params: cleanParams });
  return response.data;
}

export async function getChiTietKhachHang(id) {
  const response = await axiosClient.get(`/khach-hang/${id}`);
  return response.data;
}

export async function createKhachHang(payload) {
  const response = await axiosClient.post('/khach-hang', payload);
  return response.data;
}

export async function updateKhachHang(id, payload) {
  const response = await axiosClient.put(`/khach-hang/${id}`, payload);
  return response.data;
}

export async function deleteKhachHang(id) {
  const response = await axiosClient.delete(`/khach-hang/${id}`);
  return response.data;
}

export async function getDanhSachKhachHangChoDuyet(params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== '' && value !== null && value !== undefined,
    ),
  );
  const response = await axiosClient.get('/khach-hang/cho-duyet', { params: cleanParams });
  return response.data;
}

export async function duyetKhachHang(id) {
  const response = await axiosClient.put(`/khach-hang/${id}/duyet`);
  return response.data;
}

export async function tuChoiKhachHang(id, lyDo) {
  const response = await axiosClient.put(`/khach-hang/${id}/tu-choi`, { lyDo });
  return response.data;
}

export default {
  getProfileKhachHang,
  updateProfileKhachHang,
  yeuCauDangTinBan,
  getDanhSachKhachHang,
  getChiTietKhachHang,
  createKhachHang,
  updateKhachHang,
  deleteKhachHang,
  getDanhSachKhachHangChoDuyet,
  duyetKhachHang,
  tuChoiKhachHang,
};
