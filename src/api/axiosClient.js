import axios from 'axios';
import queryClient from './queryClient';
import { getToken, notifyAccountInvalid, removeToken } from '../utils/auth';

const ACCOUNT_INVALID_CODE = 'TAI_KHOAN_KHONG_HOP_LE';
const ACCOUNT_INVALID_MESSAGE = 'Tài khoản đã bị khóa hoặc không còn hiệu lực';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

function isRequestFromCurrentSession(config) {
  const token = getToken();
  const authorization = config?.headers?.Authorization;
  return Boolean(token) && authorization === `Bearer ${token}`;
}

function handleAccountInvalid(error) {
  if (!isRequestFromCurrentSession(error.config)) {
    return;
  }
  notifyAccountInvalid(error.response?.data?.message || ACCOUNT_INVALID_MESSAGE);
  removeToken();
  queryClient.clear();
}

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (error.response.data?.code === ACCOUNT_INVALID_CODE) {
        handleAccountInvalid(error);
      } else {
        removeToken();
      }
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
