import axiosClient from './axiosClient';

export async function searchBatDongSan(params) {
  const response = await axiosClient.get('/bat-dong-san', { params });
  return response.data;
}

export async function getBatDongSanMoiDang(params) {
  const response = await axiosClient.get('/bat-dong-san/moi-dang', { params });
  return response.data;
}

export async function getChiTietBatDongSan(id) {
  const response = await axiosClient.get(`/bat-dong-san/${id}`);
  return response.data;
}

export async function getBatDongSanCuaKhachHang(khachHangId, params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== '' && value !== null && value !== undefined,
    ),
  );
  const response = await axiosClient.get(`/khach-hang/${khachHangId}/bat-dong-san`, {
    params: cleanParams,
  });
  return response.data;
}

export async function getNhuCauPhuHopTheoBatDongSan(batDongSanId, params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== '' && value !== null && value !== undefined,
    ),
  );
  const response = await axiosClient.get(`/bat-dong-san/${batDongSanId}/nhu-cau-phu-hop`, {
    params: cleanParams,
  });
  return response.data;
}

export async function createBatDongSan(payload) {
  const response = await axiosClient.post('/bat-dong-san', payload);
  return response.data;
}

export async function uploadHinhAnhBatDongSan(file, { onProgress = null, signal } = {}) {
  const formData = new FormData();
  formData.append('files', file);
  const response = await axiosClient.post('/bat-dong-san/hinh-anh', formData, {
    signal,
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        onProgress(Math.round((event.loaded * 100) / event.total));
      }
    },
  });
  return response.data;
}

export async function getDanhSachBatDongSanQuanLy(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== undefined && item !== null && item !== '') {
          searchParams.append(key, String(item));
        }
      });
      return;
    }
    searchParams.append(key, String(value));
  });
  const response = await axiosClient.get('/bat-dong-san/quan-ly', { params: searchParams });
  return response.data;
}

export async function deleteBatDongSan(id) {
  const response = await axiosClient.delete(`/bat-dong-san/${id}`);
  return response.data;
}

export default {
  searchBatDongSan,
  getBatDongSanMoiDang,
  getChiTietBatDongSan,
  getBatDongSanCuaKhachHang,
  getNhuCauPhuHopTheoBatDongSan,
  createBatDongSan,
  uploadHinhAnhBatDongSan,
  getDanhSachBatDongSanQuanLy,
  deleteBatDongSan,
};
