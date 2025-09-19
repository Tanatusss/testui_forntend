import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/v1';

const instance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

function getToken() {
  return localStorage.getItem('token') || '';
}

// ใส่ token ลง body ของ POST/PUT/PATCH โดยอัตโนมัติ (ถ้าใน body ยังไม่มี)
instance.interceptors.request.use(
  (config) => {
    const token = getToken();
    const method = (config.method || 'get').toLowerCase();

    if (['post', 'put', 'patch'].includes(method)) {
      const data = config.data ?? {};
      if (token && typeof data === 'object' && data.token == null) {
        config.data = { ...data, token };
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// คืน res ตรง ๆ, ถ้ามี error ให้โยน Error ที่มี status/payload อ่านง่าย
instance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response) {
      const { status, data } = err.response;
      const e = new Error(data?.error?.message || err.message || 'Request failed');
      e.status = status;
      e.payload = data;
      throw e;
    }
    const e = new Error(err.message || 'Network Error');
    e.status = 0;
    e.payload = null;
    throw e;
  }
);

export default instance;
