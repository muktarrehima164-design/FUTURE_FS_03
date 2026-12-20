// Central place for frontend API calls.
// Why: keeping fetch logic in one file avoids duplication and makes backend integration easier.

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'teqwa_admin_token';

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const { anonymous = false, ...fetchOptions } = options;
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(fetchOptions.headers || {})
  };

  if (!anonymous && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...fetchOptions,
    headers
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(payload.message || 'Request failed. Please try again.');
    error.status = response.status;
    error.errors = payload.errors || {};
    throw error;
  }

  return payload;
}

export const api = {
  getToken,
  setToken,
  clearToken,

  getHealth: () => request('/health', { anonymous: true }),
  getMenuItems: (query = '') => request(`/menu-items${query}`, { anonymous: true }),
  getCategories: () => request('/categories', { anonymous: true }),
  createInquiry: (payload) =>
    request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
      anonymous: true
    }),
  createReservation: (payload) =>
    request('/reservations', {
      method: 'POST',
      body: JSON.stringify(payload),
      anonymous: true
    }),

  loginAdmin: (payload) =>
    request('/admin/login', {
      method: 'POST',
      body: JSON.stringify(payload),
      anonymous: true
    }),
  getAdminMe: () => request('/admin/me'),
  getAdminStats: () => request('/admin/stats'),
  getAdminInquiries: () => request('/admin/inquiries'),
  getAdminReservations: () => request('/admin/reservations'),
  updateInquiryStatus: (id, status) =>
    request(`/admin/inquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),
  updateReservationStatus: (id, status) =>
    request(`/admin/reservations/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),
  getAdminMenuItems: () => request('/admin/menu-items'),
  createMenuItem: (payload) =>
    request('/admin/menu-items', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  updateMenuItem: (id, payload) =>
    request(`/admin/menu-items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),
  deleteMenuItem: (id) =>
    request(`/admin/menu-items/${id}`, { method: 'DELETE' }),
  getAdminCategories: () => request('/admin/categories'),
  createCategory: (payload) =>
    request('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  updateCategory: (id, payload) =>
    request(`/admin/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),
  deleteCategory: (id) =>
    request(`/admin/categories/${id}`, { method: 'DELETE' })
};

export default api;
