import axiosClient from './axiosClient';

export async function getDanhSachChucVu() {
  const response = await axiosClient.get('/chuc-vu');
  return response.data;
}

export async function createChucVu(payload) {
  const response = await axiosClient.post('/chuc-vu', payload);
  return response.data;
}

export async function updateChucVu(id, payload) {
  const response = await axiosClient.put(`/chuc-vu/${id}`, payload);
  return response.data;
}

export async function deleteChucVu(id) {
  const response = await axiosClient.delete(`/chuc-vu/${id}`);
  return response.data;
}

export default {
  getDanhSachChucVu,
  createChucVu,
  updateChucVu,
  deleteChucVu,
};
