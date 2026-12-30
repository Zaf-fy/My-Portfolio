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

  // If request data is FormData, remove default 'Content-Type: application/json'
  // so Axios & the browser automatically generate 'multipart/form-data' with the boundary header.
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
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
      'Failed to complete admin request. Please try again.';
    return Promise.reject(new Error(errorMsg));
  }
);

// Admin Auth Endpoints
export const adminLoginApi = (credentials) => adminApi.post('/auth/login', credentials);
export const adminLogoutApi = () => adminApi.post('/auth/logout');
export const getAdminMeApi = () => adminApi.get('/auth/me');
export const changeAdminPasswordApi = (data) => adminApi.put('/auth/password', data);

// Dashboard Endpoints
export const fetchDashboardSummary = () => adminApi.get('/dashboard/summary');
export const fetchDashboardCharts = () => adminApi.get('/dashboard/charts');

// Analytics & Activity Endpoints
export const fetchAnalyticsOverview = (params = {}) => adminApi.get('/analytics/overview', { params });
export const fetchAnalyticsSummary = (params = {}) => adminApi.get('/analytics/summary', { params });
export const fetchAnalyticsTraffic = (params = {}) => adminApi.get('/analytics/traffic', { params });
export const fetchAnalyticsDevices = (params = {}) => adminApi.get('/analytics/devices', { params });
export const fetchActivityLogs = (params = {}) => adminApi.get('/activity-logs', { params });

// Admin Profile Endpoints
export const fetchAdminProfile = () => adminApi.get('/profile');
export const updateAdminProfile = (data) => adminApi.put('/profile', data);
export const updateAdminProfileApi = (data) => adminApi.put('/profile', data);
export const uploadProfileImage = (formData) => adminApi.post('/profile/upload-image', formData);

// Admin Homepage Template Endpoints
export const fetchAdminHomepageTemplateApi = () => adminApi.get('/homepage-template');
export const updateHomepageTemplateDraftApi = (data) => adminApi.put('/homepage-template/draft', data);
export const publishHomepageTemplateApi = (data) => adminApi.post('/homepage-template/publish', data);
export const restoreHomepageTemplateApi = (data) => adminApi.post('/homepage-template/restore', data);

// Admin Team / Management Endpoints
export const fetchAdminTeam = () => adminApi.get('/team');
export const createAdminTeamApi = (data) => adminApi.post('/team', data);
export const toggleAdminTeamStatusApi = (id) => adminApi.patch(`/team/${id}/status`);
export const deleteAdminTeamApi = (id) => adminApi.delete(`/team/${id}`);
export const resetAdminTeamPasswordApi = (id, data) => adminApi.post(`/team/${id}/reset-password`, data);

// Admin Projects Endpoints
export const fetchAdminProjects = () => adminApi.get('/projects');
export const fetchAdminProjectById = (id) => adminApi.get(`/projects/${id}`);
export const createProject = (data) => adminApi.post('/projects', data);
export const createAdminProjectApi = (data) => adminApi.post('/projects', data);
export const updateProject = (id, data) => adminApi.put(`/projects/${id}`, data);
export const updateAdminProjectApi = (id, data) => adminApi.put(`/projects/${id}`, data);
export const deleteProject = (id) => adminApi.delete(`/projects/${id}`);
export const deleteAdminProjectApi = (id) => adminApi.delete(`/projects/${id}`);
export const updateProjectStatusApi = (id, status) => adminApi.patch(`/projects/${id}/status`, { status });
export const toggleProjectFeatured = (id) => adminApi.patch(`/projects/${id}/featured`);
export const toggleProjectFeaturedApi = (id) => adminApi.patch(`/projects/${id}/featured`);

// Admin Skills Endpoints
export const fetchAdminSkills = () => adminApi.get('/skills');
export const createSkill = (data) => adminApi.post('/skills', data);
export const createAdminSkillApi = (data) => adminApi.post('/skills', data);
export const updateSkill = (id, data) => adminApi.put(`/skills/${id}`, data);
export const updateAdminSkillApi = (id, data) => adminApi.put(`/skills/${id}`, data);
export const deleteSkill = (id) => adminApi.delete(`/skills/${id}`);
export const deleteAdminSkillApi = (id) => adminApi.delete(`/skills/${id}`);
export const toggleSkillStatusApi = (id) => adminApi.patch(`/skills/${id}/status`);

// Admin Experience Endpoints
export const fetchAdminExperiences = () => adminApi.get('/experiences');
export const createExperience = (data) => adminApi.post('/experiences', data);
export const createAdminExperienceApi = (data) => adminApi.post('/experiences', data);
export const updateExperience = (id, data) => adminApi.put(`/experiences/${id}`, data);
export const updateAdminExperienceApi = (id, data) => adminApi.put(`/experiences/${id}`, data);
export const deleteExperience = (id) => adminApi.delete(`/experiences/${id}`);
export const deleteAdminExperienceApi = (id) => adminApi.delete(`/experiences/${id}`);

// Admin Education Endpoints
export const fetchAdminEducation = () => adminApi.get('/education');
export const createEducation = (data) => adminApi.post('/education', data);
export const createAdminEducationApi = (data) => adminApi.post('/education', data);
export const updateEducation = (id, data) => adminApi.put(`/education/${id}`, data);
export const updateAdminEducationApi = (id, data) => adminApi.put(`/education/${id}`, data);
export const deleteEducation = (id) => adminApi.delete(`/education/${id}`);
export const deleteAdminEducationApi = (id) => adminApi.delete(`/education/${id}`);

// Admin Services Endpoints
export const fetchAdminServices = () => adminApi.get('/services');
export const createService = (data) => adminApi.post('/services', data);
export const createAdminServiceApi = (data) => adminApi.post('/services', data);
export const updateService = (id, data) => adminApi.put(`/services/${id}`, data);
export const updateAdminServiceApi = (id, data) => adminApi.put(`/services/${id}`, data);
export const deleteService = (id) => adminApi.delete(`/services/${id}`);
export const deleteAdminServiceApi = (id) => adminApi.delete(`/services/${id}`);

// Admin Certificates Endpoints
export const fetchAdminCertificates = () => adminApi.get('/certificates');
export const createCertificate = (data) => adminApi.post('/certificates', data);
export const createAdminCertificateApi = (data) => adminApi.post('/certificates', data);
export const updateCertificate = (id, data) => adminApi.put(`/certificates/${id}`, data);
export const updateAdminCertificateApi = (id, data) => adminApi.put(`/certificates/${id}`, data);
export const deleteCertificate = (id) => adminApi.delete(`/certificates/${id}`);
export const deleteAdminCertificateApi = (id) => adminApi.delete(`/certificates/${id}`);

// Admin Blogs Endpoints
export const fetchAdminBlogs = () => adminApi.get('/blogs');
export const fetchAdminBlogById = (id) => adminApi.get(`/blogs/${id}`);
export const createBlog = (data) => adminApi.post('/blogs', data);
export const createAdminBlogApi = (data) => adminApi.post('/blogs', data);
export const updateBlog = (id, data) => adminApi.put(`/blogs/${id}`, data);
export const updateAdminBlogApi = (id, data) => adminApi.put(`/blogs/${id}`, data);
export const deleteBlog = (id) => adminApi.delete(`/blogs/${id}`);
export const deleteAdminBlogApi = (id) => adminApi.delete(`/blogs/${id}`);
export const updateBlogStatusApi = (id, status) => adminApi.patch(`/blogs/${id}/status`, { status });

// Admin Testimonials Endpoints
export const fetchAdminTestimonials = () => adminApi.get('/testimonials');
export const createTestimonial = (data) => adminApi.post('/testimonials', data);
export const createAdminTestimonialApi = (data) => adminApi.post('/testimonials', data);
export const updateTestimonial = (id, data) => adminApi.put(`/testimonials/${id}`, data);
export const updateAdminTestimonialApi = (id, data) => adminApi.put(`/testimonials/${id}`, data);
export const deleteTestimonial = (id) => adminApi.delete(`/testimonials/${id}`);
export const deleteAdminTestimonialApi = (id) => adminApi.delete(`/testimonials/${id}`);
export const toggleTestimonialApprovalApi = (id) => adminApi.patch(`/testimonials/${id}/approval`);

// Admin Contacts Endpoints
export const fetchAdminContacts = (params = {}) => adminApi.get('/contacts', { params });
export const fetchAdminContactById = (id) => adminApi.get(`/contacts/${id}`);
export const updateContactStatus = (id, status) => adminApi.patch(`/contacts/${id}/status`, { status });
export const updateContactStatusApi = (id, status) => adminApi.patch(`/contacts/${id}/status`, { status });
export const updateContactNotesApi = (id, notes) => adminApi.patch(`/contacts/${id}/notes`, { notes });
export const replyContactApi = (id, data) => adminApi.post(`/contacts/${id}/reply`, data);
export const deleteContact = (id) => adminApi.delete(`/contacts/${id}`);
export const deleteContactApi = (id) => adminApi.delete(`/contacts/${id}`);
export const fetchContactStats = () => adminApi.get('/contacts/stats');

// Admin Website Settings Endpoints
export const fetchAdminSettings = () => adminApi.get('/settings');
export const updateAdminSettings = (data) => adminApi.put('/settings', data);
export const updateAdminSettingsApi = (data) => adminApi.put('/settings', data);

export default adminApi;
