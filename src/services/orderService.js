import api from './api';

export const orderService = {
  placeOrder: (data) => api.post('/orders', data),
  getOrders: (params) => api.get('/orders', { params }),
  getOrderById: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, data) => api.put(`/orders/${id}/status`, data),
  initiatePayment: (id) => api.post(`/orders/${id}/pay`),
  verifyPayment: (data) => api.post('/orders/verify', data),
};

export const reviewService = {
  createReview: (data) => api.post('/reviews', data),
  getMealReviews: (mealId) => api.get(`/reviews/meal/${mealId}`),
  getCookReviews: (cookId) => api.get(`/reviews/cook/${cookId}`),
};
