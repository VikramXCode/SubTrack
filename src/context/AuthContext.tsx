import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { User, AuthState } from '@/types';
import { authService } from '@/services/auth.service';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Restore session on mount using stored token
  useEffect(() => {
    const storedToken = localStorage.getItem('subtrack_token');
    if (!storedToken) {
      setState(prev => ({ ...prev, isLoading: false }));
      return;
    }
    authService.getMe()
      .then((user) => {
        localStorage.setItem('subtrack_user', JSON.stringify(user));
        setState({ user, token: storedToken, isAuthenticated: true, isLoading: false });
      })
      .catch(() => {
        localStorage.removeItem('subtrack_token');
        localStorage.removeItem('subtrack_user');
        setState({ user: null, token: null, isAuthenticated: false, isLoading: false });
      });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const { user, token } = await authService.login(email, password);
      localStorage.setItem('subtrack_user', JSON.stringify(user));
      localStorage.setItem('subtrack_token', token);
      setState({ user, token, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (err: any) {
      // Backend can return { error: "msg" } or { errors: ["msg1", "msg2"] }
      const msg = err.response?.data?.error || 
                  (err.response?.data?.errors?.[0]) || 
                  'Login failed';
      return { success: false, error: msg };
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    try {
      const { user, token } = await authService.signup(name, email, password);
      localStorage.setItem('subtrack_user', JSON.stringify(user));
      localStorage.setItem('subtrack_token', token);
      setState({ user, token, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (err: any) {
      console.error('Signup error details:', {
        status: err.response?.status,
        data: err.response?.data,
        message: err.message
      });
      // Backend can return { error: "msg" } or { errors: ["msg1", "msg2"] }
      const msg = err.response?.data?.error || 
                  (err.response?.data?.errors?.[0]) || 
                  err.response?.data?.errors?.join(', ') ||
                  'Signup failed';
      return { success: false, error: msg };
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout().catch(() => {});
    localStorage.removeItem('subtrack_user');
    localStorage.removeItem('subtrack_token');
    setState({ user: null, token: null, isAuthenticated: false, isLoading: false });
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    try {
      await authService.resetPassword(email);
      return { success: true };
    } catch (err: any) {
      const msg = err.response?.data?.error || 'Reset failed';
      return { success: false, error: msg };
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
