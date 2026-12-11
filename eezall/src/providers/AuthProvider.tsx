
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { authService } from '../features/auth/services/authservice';
import { tokenStorage } from '../shared/services/tokenStorage';

import type {
  AuthUser,
  LoginCredentials,
} from '../features/auth/types/auth.types';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const restore = async () => {
      try {
        const access = await tokenStorage.getAccessToken();
        const savedUser = await tokenStorage.getUser();

        if (access && savedUser) {
          setUser(savedUser as AuthUser);
        }
      } catch (error) {
        console.log('Auth restore error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    restore();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const loggedInUser = await authService.login(credentials);
    setUser(loggedInUser);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used inside AuthProvider');
  }

  return context;
}
