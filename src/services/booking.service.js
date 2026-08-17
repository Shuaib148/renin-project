import api from './api';

export const bookingService = {
  // Create booking
  createBooking: async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },

  // Get user bookings
  getBookings: async (params = {}) => {
    const response = await api.get('/bookings', { params });
    return response.data;
  },

  // Get single booking
  getBooking: async (bookingId) => {
    const response = await api.get(`/bookings/${bookingId}`);
    return response.data;
  },

  // Check availability
  checkAvailability: async (productId, date, slot) => {
    const response = await api.get('/bookings/available-slots', {
      params: { productId, date, slot },
    });
    return response.data;
  },

  // Calculate booking price
  calculatePrice: async (bookingData) => {
    const response = await api.post('/bookings/calculate-price', bookingData);
    return response.data;
  },

  // Cancel booking
  cancelBooking: async (bookingId, reason) => {
    const response = await api.put(`/bookings/${bookingId}/cancel`, { reason });
    return response.data;
  },
};
