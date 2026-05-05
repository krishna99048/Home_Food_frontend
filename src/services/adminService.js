import api from './api';

export const adminService = {
  getStats: () => api.get('/admin/stats'),
  getUsers: () => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getMeals: () => api.get('/admin/meals'),
  deleteMeal: (id) => api.delete(`/admin/meals/${id}`),
  getOrders: () => api.get('/admin/orders'),
};
