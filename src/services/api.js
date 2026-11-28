import axios from 'axios';

// Centralized Axios instance
const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3800';
const baseURL = rawBaseUrl.endsWith('/') ? rawBaseUrl.slice(0, -1) : rawBaseUrl;

export const API_BASE_URL = baseURL;

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('daypilot_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for consistent error extraction and handling 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.msg ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred. Please try again.';

    if (status === 401) {
      // Token is invalid or expired
      localStorage.removeItem('daypilot_token');
      // Dispatch a custom event so AuthContext can handle logout cleanly without hard reload
      window.dispatchEvent(new CustomEvent('daypilot:unauthorized'));
    }

    return Promise.reject(new Error(message));
  }
);

export default api;
