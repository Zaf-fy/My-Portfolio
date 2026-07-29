import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Response Interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const errorMsg =
      error.response?.data?.message ||
      error.message ||
      'Failed to connect to the portfolio server. Please verify your connection.';
    return Promise.reject(new Error(errorMsg));
  }
);

// Public Portfolio Endpoints
export const fetchHomeData = () => api.get('/public/home');
export const fetchProfile = () => api.get('/public/profile');
export const fetchSkills = (category) => api.get('/public/skills', { params: { category } });
export const fetchExperiences = () => api.get('/public/experiences');
export const fetchEducation = () => api.get('/public/education');
export const fetchServices = () => api.get('/public/services');
export const fetchCertificates = () => api.get('/public/certificates');
export const fetchSettings = () => api.get('/public/settings');

// Projects Endpoints
export const fetchProjects = (filters = {}) => api.get('/projects', { params: filters });
export const fetchFeaturedProjects = () => api.get('/projects/featured');
export const fetchProjectBySlug = (slug) => api.get(`/projects/${slug}`);

// Contact Form Endpoint
export const submitContactForm = (formData) => api.post('/contacts', formData);

// Analytics Telemetry Endpoint
export const trackAnalyticsEvent = (eventData) => api.post('/analytics/event', eventData);

export default api;
