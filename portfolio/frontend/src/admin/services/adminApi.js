import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const adminApi = axios.create({
  baseURL: `${API_BASE_URL}/admin`,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

// Request Interceptor: Attach Access Token & CSRF Token
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Get CSRF cookie value if present
  const cookies = document.cookie.split('; ');
  const csrfCookie = cookies.find((row) => row.startsWith('csrfToken='));
  if (csrfCookie) {
    config.headers['X-CSRF-Token'] = csrfCookie.split('=')[1];
  }

  return config;
});

// Response Interceptor: Handle Token Refresh & Errors
adminApi.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized & Token Refresh
    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/auth/login')) {
      originalRequest._retry = true;
      try {
        const refreshRes = await axios.post(
          `${API_BASE_URL}/admin/auth/refresh`,
          {},
          { withCredentials: true }
        );
        if (refreshRes.data?.success && refreshRes.data?.data?.accessToken) {
          const newToken = refreshRes.data.data.accessToken;
          localStorage.setItem('admin_access_token', newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return adminApi(originalRequest);
        }
      } catch (refreshErr) {
        localStorage.removeItem('admin_access_token');
        if (!window.location.pathname.includes('/admin/login')) {
          window.location.href = '/admin/login';
        }
      }
    }

    const errorMsg =
      error.response?.data?.message ||
      error.message ||
      'An error occurred while connecting to the admin server.';
    return Promise.reject(new Error(errorMsg));
  }
);

// Admin Auth Services
export const adminLoginApi = (credentials) => adminApi.post('/auth/login', credentials);
export const adminLogoutApi = () => adminApi.post('/auth/logout');
export const getAdminMeApi = () => adminApi.get('/auth/me');
export const changeAdminPasswordApi = (data) => adminApi.patch('/auth/change-password', data);

// Dashboard & Analytics
export const fetchDashboardSummary = () => adminApi.get('/dashboard/summary');
export const fetchDashboardCharts = () => adminApi.get('/dashboard/charts');
export const fetchAnalyticsSummary = (params) => adminApi.get('/analytics/summary', { params });
export const fetchAnalyticsTraffic = (params) => adminApi.get('/analytics/traffic', { params });
export const fetchAnalyticsProjects = () => adminApi.get('/analytics/projects');
export const fetchAnalyticsDevices = () => adminApi.get('/analytics/devices');

// Content Management APIs
export const fetchAdminProfile = () => adminApi.get('/profile');
export const updateAdminProfileApi = (formData) =>
  adminApi.patch('/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const fetchAdminProjects = (params) => adminApi.get('/projects', { params });
export const fetchAdminProjectById = (id) => adminApi.get(`/projects/${id}`);
export const createAdminProjectApi = (formData) =>
  adminApi.post('/projects', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateAdminProjectApi = (id, formData) =>
  adminApi.patch(`/projects/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteAdminProjectApi = (id) => adminApi.delete(`/projects/${id}`);
export const updateProjectStatusApi = (id, status) => adminApi.patch(`/projects/${id}/status`, { status });
export const toggleProjectFeaturedApi = (id) => adminApi.patch(`/projects/${id}/featured`);
export const reorderProjectsApi = (items) => adminApi.patch('/projects/reorder', { items });

export const fetchAdminSkills = (params) => adminApi.get('/skills', { params });
export const createAdminSkillApi = (data) => adminApi.post('/skills', data);
export const updateAdminSkillApi = (id, data) => adminApi.patch(`/skills/${id}`, data);
export const deleteAdminSkillApi = (id) => adminApi.delete(`/skills/${id}`);
export const toggleSkillStatusApi = (id) => adminApi.patch(`/skills/${id}/status`);

export const fetchAdminExperiences = () => adminApi.get('/experiences');
export const createAdminExperienceApi = (data) => adminApi.post('/experiences', data);
export const updateAdminExperienceApi = (id, data) => adminApi.patch(`/experiences/${id}`, data);
export const deleteAdminExperienceApi = (id) => adminApi.delete(`/experiences/${id}`);

export const fetchAdminEducation = () => adminApi.get('/education');
export const createAdminEducationApi = (data) => adminApi.post('/education', data);
export const updateAdminEducationApi = (id, data) => adminApi.patch(`/education/${id}`, data);
export const deleteAdminEducationApi = (id) => adminApi.delete(`/education/${id}`);

export const fetchAdminServices = () => adminApi.get('/services');
export const createAdminServiceApi = (data) => adminApi.post('/services', data);
export const updateAdminServiceApi = (id, data) => adminApi.patch(`/services/${id}`, data);
export const deleteAdminServiceApi = (id) => adminApi.delete(`/services/${id}`);

export const fetchAdminCertificates = () => adminApi.get('/certificates');
export const createAdminCertificateApi = (formData) =>
  adminApi.post('/certificates', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateAdminCertificateApi = (id, formData) =>
  adminApi.patch(`/certificates/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteAdminCertificateApi = (id) => adminApi.delete(`/certificates/${id}`);

export const fetchAdminBlogs = (params) => adminApi.get('/blogs', { params });
export const fetchAdminBlogById = (id) => adminApi.get(`/blogs/${id}`);
export const createAdminBlogApi = (formData) =>
  adminApi.post('/blogs', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateAdminBlogApi = (id, formData) =>
  adminApi.patch(`/blogs/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteAdminBlogApi = (id) => adminApi.delete(`/blogs/${id}`);
export const updateBlogStatusApi = (id, status) => adminApi.patch(`/blogs/${id}/status`, { status });

export const fetchAdminTestimonials = (params) => adminApi.get('/testimonials', { params });
export const createAdminTestimonialApi = (formData) =>
  adminApi.post('/testimonials', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateAdminTestimonialApi = (id, formData) =>
  adminApi.patch(`/testimonials/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteAdminTestimonialApi = (id) => adminApi.delete(`/testimonials/${id}`);
export const toggleTestimonialApprovalApi = (id) => adminApi.patch(`/testimonials/${id}/approve`);

export const fetchAdminContacts = (params) => adminApi.get('/contacts', { params });
export const fetchAdminContactById = (id) => adminApi.get(`/contacts/${id}`);
export const updateContactStatusApi = (id, status) => adminApi.patch(`/contacts/${id}/status`, { status });
export const updateContactNotesApi = (id, adminNotes) => adminApi.patch(`/contacts/${id}/notes`, { adminNotes });
export const replyContactApi = (id, data) => adminApi.post(`/contacts/${id}/reply`, data);
export const deleteContactApi = (id) => adminApi.delete(`/contacts/${id}`);
export const bulkContactActionApi = (data) => adminApi.post('/contacts/bulk', data);

export const fetchAdminSettings = () => adminApi.get('/settings');
export const updateAdminSettingsApi = (formData) =>
  adminApi.patch('/settings', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const fetchActivityLogs = (params) => adminApi.get('/activity-logs', { params });
export const fetchAdminTeam = (params) => adminApi.get('/admins', { params });
export const createAdminTeamApi = (data) => adminApi.post('/admins', data);
export const updateAdminTeamApi = (id, data) => adminApi.patch(`/admins/${id}`, data);
export const toggleAdminTeamStatusApi = (id) => adminApi.patch(`/admins/${id}/status`);
export const resetAdminTeamPasswordApi = (id, newPassword) => adminApi.post(`/admins/${id}/reset-password`, { newPassword });
export const deleteAdminTeamApi = (id) => adminApi.delete(`/admins/${id}`);

// Homepage Template APIs
export const fetchAdminHomepageTemplateApi = () => adminApi.get('/homepage-template');
export const updateHomepageTemplateDraftApi = (template) => adminApi.patch('/homepage-template/draft', { template });
export const publishHomepageTemplateApi = (template) => adminApi.post('/homepage-template/publish', { template });
export const restoreHomepageTemplateApi = () => adminApi.post('/homepage-template/restore');

export default adminApi;
