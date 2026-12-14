import axiosClient from './axiosClient';

export async function moHoiThoai(batDongSanId) {
  const response = await axiosClient.post('/hoi-thoai', { batDongSanId });
  return response.data;
}

export async function getDanhSachHoiThoai(params) {
  const response = await axiosClient.get('/hoi-thoai', { params });
  return response.data;
}

export async function getSoHoiThoaiChuaDoc() {
  const response = await axiosClient.get('/hoi-thoai/chua-doc');
  return response.data;
}

export async function getTinNhan(hoiThoaiId, params) {
  const response = await axiosClient.get(`/hoi-thoai/${hoiThoaiId}/tin-nhan`, { params });
  return response.data;
}

export async function guiTinNhan(hoiThoaiId, noiDung) {
  const response = await axiosClient.post(`/hoi-thoai/${hoiThoaiId}/tin-nhan`, { noiDung });
  return response.data;
}

export async function markHoiThoaiDaDoc(hoiThoaiId) {
  const response = await axiosClient.patch(`/hoi-thoai/${hoiThoaiId}/da-doc`);
  return response.data;
}

export default {
  moHoiThoai,
  getDanhSachHoiThoai,
  getSoHoiThoaiChuaDoc,
  getTinNhan,
  guiTinNhan,
  markHoiThoaiDaDoc,
};
