import axiosInstance from '../axiosInstance';

export async function register({ name, email, password, role }) {
  const response = await axiosInstance.post('/auth/register', { name, email, password, role });
  return response.data;
}

export async function login({ email, password }) {
  const response = await axiosInstance.post('/auth/login', { email, password });
  return response.data;
}

export function saveSession(authResponse) {
  localStorage.setItem('token', authResponse.token);
  localStorage.setItem('user', JSON.stringify({
    id: authResponse.id,
    name: authResponse.name,
    email: authResponse.email,
    role: authResponse.role,
  }));
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export function getCurrentUser() {
  const raw = localStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem('token'));
}

const authAPI = { register, login, saveSession, logout, getCurrentUser, isAuthenticated };

export default authAPI;