import axiosClient from './axiosClient';

export async function getThongKe(params) {
  const response = await axiosClient.get('/thong-ke', { params });
  return response.data;
}

export async function getChiTietGiaoDichThongKe(params) {
  const response = await axiosClient.get('/thong-ke/giao-dich', { params });
  return response.data;
}

export async function getSoSanhNam(params) {
  const response = await axiosClient.get('/thong-ke/so-sanh-nam', { params });
  return response.data;
}

export async function getThongKeNhanVien(params) {
  const response = await axiosClient.get('/thong-ke/nhan-vien', { params });
  return response.data;
}

export default {
  getThongKe,
  getChiTietGiaoDichThongKe,
  getSoSanhNam,
  getThongKeNhanVien,
};
