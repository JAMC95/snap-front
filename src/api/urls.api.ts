import { apiClient } from './client';
import type { CreateUrlRequest, Url } from '@/types/url.types';

export const urlsApi = {
  list: async (): Promise<Url[]> => {
    const res = await apiClient.get<Url[]>('/urls');
    return res.data;
  },

  create: async (data: CreateUrlRequest): Promise<Url> => {
    const res = await apiClient.post<Url>('/urls', data);
    return res.data;
  },

  remove: async (code: string): Promise<void> => {
    await apiClient.delete(`/urls/${code}`);
  },
};
