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

export default {
  getDuAnList,
  getDuAnNoiBat,
  getDuAnById,
  getBatDongSanCuaDuAn,
};
