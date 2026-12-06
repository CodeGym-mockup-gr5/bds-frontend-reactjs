import axiosClient from './axiosClient';

export async function getDanhSachGiaoDich(params) {
  const response = await axiosClient.get('/giao-dich', { params });
  return response.data;
}

export async function getGoiYGiaoDich(params) {
  const response = await axiosClient.get('/giao-dich/goi-y', { params });
  return response.data;
}

export async function getGiaoDichById(id) {
  const response = await axiosClient.get(`/giao-dich/${id}`);
  return response.data;
}

export async function createGiaoDich(payload) {
  const response = await axiosClient.post('/giao-dich', payload);
  return response.data;
}

export async function updateGiaoDich(id, payload) {
  const response = await axiosClient.put(`/giao-dich/${id}`, payload);
  return response.data;
}

export async function deleteGiaoDich(id) {
  const response = await axiosClient.delete(`/giao-dich/${id}`);
  return response.data;
}

export default {
  getDanhSachGiaoDich,
  getGoiYGiaoDich,
  getGiaoDichById,
  createGiaoDich,
  updateGiaoDich,
  deleteGiaoDich,
};
