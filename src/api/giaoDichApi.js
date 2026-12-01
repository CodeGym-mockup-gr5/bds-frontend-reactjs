import axiosClient from './axiosClient';

export async function getDanhSachGiaoDich(params) {
  const response = await axiosClient.get('/giao-dich', { params });
  return response.data;
}

export default {
  getDanhSachGiaoDich,
};
