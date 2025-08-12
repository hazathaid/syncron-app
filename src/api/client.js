import { API_URL } from '@env';
import axios from 'axios';

// const API_URL = 'http://192.168.1.2:8000/api'; // ganti IP sesuai IP local kamu
// const API_URL = 'https://gold-horse-555556.hostingersite.com/api'; // ganti IP sesuai IP local kamu

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export default api;
