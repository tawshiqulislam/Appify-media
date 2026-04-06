import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // your Laravel API URL
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // if using cookies; otherwise use token
});

// Attach token to every request if stored in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
