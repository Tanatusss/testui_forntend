import api from './axiosInstance.js';

// POST /v1/getMeasurement
export async function apiGetMeasurement() {
  const res = await api.post('/getMeasurement', {}); // token ถูกใส่โดย interceptor
  return res.data;
}

// POST /v1/getListMeasurement
export async function apiGetListMeasurement(registration_codes = []) {
  const res = await api.post('/getListMeasurement', { registration_codes });
  return res.data;
}

// POST /v1/getCompanyMeasurement
export async function apiGetCompanyMeasurement(registration_code) {
  const res = await api.post('/getCompanyMeasurement', { registration_code });
  return res.data;
}

// เผื่ออยาก set token แบบโปรแกรมมาติค (นอกจาก TokenBar)
export function setToken(token) {
  localStorage.setItem('token', token || '');
}
