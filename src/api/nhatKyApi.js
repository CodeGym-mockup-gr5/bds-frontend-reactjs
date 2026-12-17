import axiosClient from './axiosClient';

export async function getDanhSachNhatKy(params) {
  const response = await axiosClient.get('/nhat-ky', { params });
  return response.data;
}

export default { getDanhSachNhatKy };
