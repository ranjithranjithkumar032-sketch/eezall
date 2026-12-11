
import { API_ENDPOINTS } from '../../../shared/constants/api';
import { apiRequest } from '../../../shared/services/apiClient';
import type { ListingResponse } from '../types/listing.types';

export const listingService = {
  getAll: () => apiRequest<ListingResponse>(API_ENDPOINTS.LISTINGS),
};
    