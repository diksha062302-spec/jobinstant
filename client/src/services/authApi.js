import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Request interceptor to attach JWT token
API.interceptors.request.use(config => {
  const token = localStorage.getItem('jobinstant-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle 401 errors
API.interceptors.response.use response => {
  return response;
}, error => {
  const originalRequest = error.config;
  if (error.response.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;
    localStorage.removeItem('jobinstant-token');
    localStorage.removeItem('jobinstant-user');
    window.location.href = '/login';
  }
  return Promise.reject(error);
});

export default API;