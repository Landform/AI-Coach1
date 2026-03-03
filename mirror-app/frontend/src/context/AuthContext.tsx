import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { api, ApiError } from '../services/api';
import type { AuthState } from '../types';

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    userId: null,
    error: null,
  });

  // Check for existing token on mount
  useEffect(() => {
    const token = api.getToken();
    if (token) {
      // Validate token by fetching profile
      api.getProfile()
        .then((profile) => {
          setState({
            isAuthenticated: true,
            isLoading: false,
            userId: api.getUserId(), // Retrieve stored userId
            error: null,
          });
        })
        .catch(() => {
          // Token invalid or expired
          api.clearToken();
          setState({
            isAuthenticated: false,
            isLoading: false,
            userId: null,
            error: null,
          });
        });
    } else {
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await api.login(email, password);
      setState({
        isAuthenticated: true,
        isLoading: false,
        userId: response.userId,
        error: null,
      });
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Login failed';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: message,
      }));
      throw err;
    }
  }, []);

  const register = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await api.register(email, password);
      setState({
        isAuthenticated: true,
        isLoading: false,
        userId: response.userId,
        error: null,
      });
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Registration failed';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: message,
      }));
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    api.logout();
    setState({
      isAuthenticated: false,
      isLoading: false,
      userId: null,
      error: null,
    });
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
