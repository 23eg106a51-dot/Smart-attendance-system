import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Redirect to login on 401
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────────────────────────────
export const login = (data) => API.post('/auth/login', data);
export const logout = () => API.post('/auth/logout');

// ── Students ──────────────────────────────────────────────────────────────────
export const getStudents = () => API.get('/students');
export const getStudentById = (id) => API.get(`/students/${id}`);
export const createStudent = (data) => API.post('/students', data);
export const updateStudent = (id, data) => API.put(`/students/${id}`, data);
export const deleteStudent = (id) => API.delete(`/students/${id}`);

// ── Attendance ────────────────────────────────────────────────────────────────
export const markAttendance = (data) => API.post('/attendance/mark', data);
export const getAttendanceByDate = (date, classId) => API.get(`/attendance?date=${date}&classId=${classId}`);
export const getAttendanceReport = (params) => API.get('/attendance/report', { params });
export const getStudentAttendance = (studentId) => API.get(`/attendance/student/${studentId}`);
export const markFaceAttendance = (data) => API.post('/attendance/face', data);

// ── Leave ─────────────────────────────────────────────────────────────────────
export const applyLeave = (data) => API.post('/leave/apply', data);
export const getLeaveRequests = () => API.get('/leave');
export const updateLeaveStatus = (id, status) => API.put(`/leave/${id}/status`, { status });
export const getStudentLeaves = (studentId) => API.get(`/leave/student/${studentId}`);

// ── Dashboard ─────────────────────────────────────────────────────────────────
export const getDashboardStats = () => API.get('/dashboard/stats');
export const getWeeklyReport = () => API.get('/dashboard/weekly');

export default API;
