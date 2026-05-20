import { apiClient } from './client';
import type { DashboardData, UrlStats } from '@/types/analytics.types';

export const analyticsApi = {
  dashboard: async (days = 30): Promise<DashboardData> => {
    const res = await apiClient.get<DashboardData>('/urls/dashboard', {
      params: { days },
    });
    return res.data;
  },

  urlStats: async (code: string): Promise<UrlStats> => {
    const res = await apiClient.get<UrlStats>(`/urls/${code}/stats`);
    return res.data;
  },
};
