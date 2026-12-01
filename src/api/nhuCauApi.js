import axiosClient from './axiosClient';

export async function getNhuCauCuaToi(params) {
  const response = await axiosClient.get('/khach-hang/me/nhu-cau', { params });
  return response.data;
}

export async function getDanhSachNhuCau(params) {
  const response = await axiosClient.get('/nhu-cau', { params });
  return response.data;
}

export async function getThongKeTrangThaiNhuCau() {
  const response = await axiosClient.get('/nhu-cau/thong-ke-trang-thai');
  return response.data;
}

export async function duyetNhuCau(id) {
  const response = await axiosClient.put(`/nhu-cau/${id}/duyet`);
  return response.data;
}

export async function tuChoiNhuCau(id, lyDo) {
  const response = await axiosClient.put(`/nhu-cau/${id}/tu-choi`, { lyDo });
  return response.data;
}

export default {
  getNhuCauCuaToi,
  getDanhSachNhuCau,
  getThongKeTrangThaiNhuCau,
  duyetNhuCau,
  tuChoiNhuCau,
};
