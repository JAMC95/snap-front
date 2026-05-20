import { apiClient } from './client';
import type { LoginRequest, RegisterRequest, Token } from '@/types/auth.types';

export const authApi = {
  register: async (data: RegisterRequest): Promise<Token> => {
    const res = await apiClient.post<Token>('/auth/register', data);
    return res.data;
  },

  login: async (data: LoginRequest): Promise<Token> => {
    const res = await apiClient.post<Token>('/auth/login', data);
    return res.data;
  },
};
