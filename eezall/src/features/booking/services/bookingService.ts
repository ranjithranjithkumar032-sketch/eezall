
import { API_ENDPOINTS } from '../../../shared/constants/api';
import { apiRequest } from '../../../shared/services/apiClient';

export const bookingService = {
  getMyBookings: async () => {
    return apiRequest(API_ENDPOINTS.RENTALS, {
      method: 'GET',
      requiresAuth: true,
    });
  },
};
