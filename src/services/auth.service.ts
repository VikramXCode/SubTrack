import api from '@/lib/api';
import type { User } from '@/types';

interface LoginResponse {
  user: User;
  token: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },

  signup: async (name: string, email: string, password: string): Promise<LoginResponse> => {
    const { data } = await api.post('/auth/signup', { name, email, password });
    return data;
  },

  getMe: async (): Promise<User> => {
    const { data } = await api.get('/auth/me');
    return data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  resetPassword: async (email: string): Promise<{ message: string }> => {
    const { data } = await api.post('/auth/reset-password', { email });
    return data;
  },

  confirmResetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    const { data } = await api.post('/auth/reset-password/confirm', { token, newPassword });
    return data;
  },
};
