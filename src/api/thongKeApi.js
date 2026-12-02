import axiosClient from './axiosClient';

export async function getThongKe(params) {
  const response = await axiosClient.get('/thong-ke', { params });
  return response.data;
}

export async function getChiTietGiaoDichThongKe(params) {
  const response = await axiosClient.get('/thong-ke/giao-dich', { params });
  return response.data;
}

export default {
  getThongKe,
  getChiTietGiaoDichThongKe,
};
