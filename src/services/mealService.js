import api from './api';

export const mealService = {
  // Public
  getMeals: (params) => api.get('/meals', { params }),
  getMealById: (id) => api.get(`/meals/${id}`),
  getPublicStats: () => api.get('/meals/public/stats'),
  getCategories: () => api.get('/meals/categories'),

  // Cook only
  createMeal: (data) => api.post('/meals', data),
  updateMeal: (id, data) => api.put(`/meals/${id}`, data),
  deleteMeal: (id) => api.delete(`/meals/${id}`),
  getMyCookMeals: () => api.get('/meals/cook/my-meals'),
  getCookStats: () => api.get('/meals/cook/stats'),
};
