
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Attach JWT token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jobinstant-token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle authentication errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('jobinstant-token');
      localStorage.removeItem('jobinstant-user');

      // This project uses conditional rendering, not React Router.
      window.location.assign('/');
    }

    return Promise.reject(error);
  }
);

// GET applications
export const getApplications = async (params = {}) => {
  const response = await API.get('/applications', { params });
  return response.data;
};

// ADD application
export const addApplication = async (applicationData) => {
  const response = await API.post('/applications', applicationData);
  return response.data;
};

// UPDATE application
export const updateApplication = async (id, applicationData) => {
  const response = await API.put(
    `/applications/${id}`,
    applicationData
  );
  return response.data;
};

// DELETE application
export const deleteApplication = async (id) => {
  const response = await API.delete(`/applications/${id}`);
  return response.data;
};

export default API;
