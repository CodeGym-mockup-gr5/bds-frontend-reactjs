import axiosClient from './axiosClient';
import { cleanParams } from '../utils/queryParams';

export async function getDuAnList(params = {}) {
  const response = await axiosClient.get('/du-an', { params: cleanParams(params) });
  return response.data;
}

export async function getDuAnNoiBat() {
  const response = await axiosClient.get('/du-an/noi-bat');
  return response.data;
}

export async function getLuaChonDuAn() {
  const response = await axiosClient.get('/du-an/lua-chon');
  return response.data;
}

export async function getDuAnById(id) {
  const response = await axiosClient.get(`/du-an/${id}`);
  return response.data;
}

export async function getBatDongSanCuaDuAn(id, params = {}) {
  const response = await axiosClient.get(`/du-an/${id}/bat-dong-san`, {
    params: cleanParams(params),
  });
  return response.data;
}

export async function createDuAn(payload) {
  const response = await axiosClient.post('/du-an', payload);
  return response.data;
}

export async function updateDuAn(id, payload) {
  const response = await axiosClient.put(`/du-an/${id}`, payload);
  return response.data;
}

export async function deleteDuAn(id) {
  const response = await axiosClient.delete(`/du-an/${id}`);
  return response.data;
}

export async function uploadHinhAnhDuAn(file) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axiosClient.post('/du-an/hinh-anh', formData);
  return response.data;
}

export default {
  getDuAnList,
  getDuAnNoiBat,
  getLuaChonDuAn,
  getDuAnById,
  getBatDongSanCuaDuAn,
  createDuAn,
  updateDuAn,
  deleteDuAn,
  uploadHinhAnhDuAn,
};
