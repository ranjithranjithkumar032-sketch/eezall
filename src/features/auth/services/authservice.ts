
import {
  RegisterRequest,
  RegisterResponse,
  LoginCredentials,
  AuthUser,
} from '../types/auth.types';

import { tokenStorage } from '../../../shared/services/tokenStorage';

const API_BASE_URL = 'https://api.eezall.com/api';

interface LoginResponse {
  access: string;
  refresh: string;
  user: AuthUser;
}

export const authService = {
  register: async (data: RegisterRequest): Promise<RegisterResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/register/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(JSON.stringify(result));
    }

    return result as RegisterResponse;
  },

  login: async (credentials: LoginCredentials): Promise<AuthUser> => {
    const response = await fetch(`${API_BASE_URL}/auth/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(JSON.stringify(result));
    }

    const data = result as LoginResponse;

    await tokenStorage.saveTokens(data.access, data.refresh);
    await tokenStorage.saveUser(data.user);

    return data.user;
  },

  logout: async () => {
    await tokenStorage.clear();
  },
};
