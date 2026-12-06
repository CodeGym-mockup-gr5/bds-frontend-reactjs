import axiosClient from './axiosClient';

function toFormData({ tenBieuMau, noiDung, tep }) {
  const formData = new FormData();
  formData.append('tenBieuMau', tenBieuMau);
  formData.append('noiDung', noiDung ?? '');
  if (tep) {
    formData.append('tep', tep);
  }
  return formData;
}

export async function getDanhSachBieuMau(params) {
  const response = await axiosClient.get('/bieu-mau', { params });
  return response.data;
}

export async function getBieuMauById(id) {
  const response = await axiosClient.get(`/bieu-mau/${id}`);
  return response.data;
}

export async function createBieuMau(payload) {
  const response = await axiosClient.post('/bieu-mau', toFormData(payload));
  return response.data;
}

export async function updateBieuMau(id, payload) {
  const response = await axiosClient.put(`/bieu-mau/${id}`, toFormData(payload));
  return response.data;
}

export async function deleteBieuMau(id) {
  const response = await axiosClient.delete(`/bieu-mau/${id}`);
  return response.data;
}

export default {
  getDanhSachBieuMau,
  getBieuMauById,
  createBieuMau,
  updateBieuMau,
  deleteBieuMau,
};
