/*
//----->Api instance
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,  // ✅ 10 seconds
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
});

export default api;






import api from './services/api';

// GET
const users = await api.get('/users');
// Response: { data: [...], status: 200 }

// POST
const user = await api.post('/users', { name: 'John' });

// PUT
const updated = await api.put('/users/1', { name: 'Jane' });

// DELETE
await api.delete('/users/1');

// File upload
const formData = new FormData();
formData.append('file', file);
await api.post('/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});













//------------------------------------>interceptor

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

// Request interceptor - Token automatically add karega
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - 401 pe auto logout
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
*/