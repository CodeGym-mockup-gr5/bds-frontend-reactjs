import axiosClient from './axiosClient';
import { cleanParams } from '../utils/queryParams';

export async function getNhuCauCuaToi(params) {
  const response = await axiosClient.get('/khach-hang/me/nhu-cau', { params });
  return response.data;
}

export async function taoNhuCauCuaToi(payload) {
  const response = await axiosClient.post('/khach-hang/me/nhu-cau', payload);
  return response.data;
}

export async function guiLaiNhuCauCuaToi(id, payload) {
  const response = await axiosClient.put(`/khach-hang/me/nhu-cau/${id}`, payload);
  return response.data;
}

export async function xoaNhuCauCuaToi(id) {
  const response = await axiosClient.delete(`/khach-hang/me/nhu-cau/${id}`);
  return response.data;
}

export async function getNhuCauCuaKhachHang(khachHangId, params = {}) {
  const response = await axiosClient.get(`/khach-hang/${khachHangId}/nhu-cau`, {
    params: cleanParams(params),
  });
  return response.data;
}

export async function taoNhuCauChoKhachHang(khachHangId, payload) {
  const response = await axiosClient.post(`/khach-hang/${khachHangId}/nhu-cau`, payload);
  return response.data;
}

export async function getGoiYBatDongSan(nhuCauId) {
  const response = await axiosClient.get(`/nhu-cau/${nhuCauId}/goi-y`);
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
  taoNhuCauCuaToi,
  guiLaiNhuCauCuaToi,
  xoaNhuCauCuaToi,
  getNhuCauCuaKhachHang,
  taoNhuCauChoKhachHang,
  getGoiYBatDongSan,
  getDanhSachNhuCau,
  getThongKeTrangThaiNhuCau,
  duyetNhuCau,
  tuChoiNhuCau,
};
