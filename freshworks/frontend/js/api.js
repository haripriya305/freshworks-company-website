/* ===========================================================
   FreshWorks — API helper (talks to backend REST API)
=========================================================== */
const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:5000/api'
  : '/api';

async function apiRequest(path, { method = 'GET', body = null, auth = false } = {}){
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = localStorage.getItem('fw_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

const Api = {
  // Auth
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  me: () => apiRequest('/auth/me', { auth: true }),

  // Contact
  sendContact: (payload) => apiRequest('/contact', { method: 'POST', body: payload }),

  // Blog
  getPosts: () => apiRequest('/blog'),
  getPost: (slug) => apiRequest(`/blog/${slug}`),

  // Dashboard / analytics
  getAnalyticsSummary: () => apiRequest('/analytics/summary', { auth: true }),
  getTickets: () => apiRequest('/tickets', { auth: true }),

  // Admin
  getUsers: () => apiRequest('/admin/users', { auth: true }),
  updateUserRole: (id, role) => apiRequest(`/admin/users/${id}`, { method: 'PATCH', body: { role }, auth: true }),
  deleteUser: (id) => apiRequest(`/admin/users/${id}`, { method: 'DELETE', auth: true }),
  getContactMessages: () => apiRequest('/admin/messages', { auth: true })
};
