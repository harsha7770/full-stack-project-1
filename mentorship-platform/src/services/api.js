import axios from 'axios';

// Create axios instance with base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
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

// Handle responses
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  }
);

// Auth API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  verifyToken: () => api.get('/auth/verify'),
};

// Mentor API calls
export const mentorAPI = {
  getAllMentors: () => api.get('/mentors'),
  getMentorById: (id) => api.get(`/mentors/${id}`),
  getFilteredMentors: (filters) => api.get('/mentors', { params: filters }),
  createMentor: (data) => api.post('/mentors', data),
  updateMentor: (id, data) => api.put(`/mentors/${id}`, data),
  deleteMentor: (id) => api.delete(`/mentors/${id}`),
};

// Mentee API calls
export const menteeAPI = {
  getAllMentees: () => api.get('/mentees'),
  getMenteeById: (id) => api.get(`/mentees/${id}`),
  createMentee: (data) => api.post('/mentees', data),
  updateMentee: (id, data) => api.put(`/mentees/${id}`, data),
  deleteMentee: (id) => api.delete(`/mentees/${id}`),
};

// Session API calls
export const sessionAPI = {
  getAllSessions: () => api.get('/sessions'),
  getSessionById: (id) => api.get(`/sessions/${id}`),
  getUserSessions: (userId) => api.get(`/sessions/user/${userId}`),
  createSession: (data) => api.post('/sessions', data),
  updateSession: (id, data) => api.put(`/sessions/${id}`, data),
  deleteSession: (id) => api.delete(`/sessions/${id}`),
  scheduleSession: (data) => api.post('/sessions/schedule', data),
};

// Matching API calls
export const matchingAPI = {
  matchMentorWithMentee: (data) => api.post('/matching/match', data),
  getMatches: () => api.get('/matching/matches'),
  getMatchById: (id) => api.get(`/matching/matches/${id}`),
};

// Progress API calls
export const progressAPI = {
  getProgress: (userId) => api.get(`/progress/${userId}`),
  updateProgress: (userId, data) => api.put(`/progress/${userId}`, data),
  getMilestones: (userId) => api.get(`/progress/${userId}/milestones`),
  addMilestone: (userId, data) => api.post(`/progress/${userId}/milestones`, data),
};

// Dashboard API calls
export const dashboardAPI = {
  getAdminStats: () => api.get('/dashboard/admin/stats'),
  getMenteeStats: (userId) => api.get(`/dashboard/mentee/${userId}/stats`),
  getMentorStats: (userId) => api.get(`/dashboard/mentor/${userId}/stats`),
};

export default api;
