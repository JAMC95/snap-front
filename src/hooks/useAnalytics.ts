import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/api/analytics.api';

export const analyticsQueryKeys = {
  all: ['analytics'] as const,
  dashboard: (days: number) => [...analyticsQueryKeys.all, 'dashboard', days] as const,
  urlStats: (code: string) => [...analyticsQueryKeys.all, 'stats', code] as const,
};

export function useDashboard(days = 30) {
  return useQuery({
    queryKey: analyticsQueryKeys.dashboard(days),
    queryFn: () => analyticsApi.dashboard(days),
    staleTime: 0,
  });
}

export function useUrlStats(code: string) {
  return useQuery({
    queryKey: analyticsQueryKeys.urlStats(code),
    queryFn: () => analyticsApi.urlStats(code),
    enabled: Boolean(code),
    staleTime: 0,
  });
}
