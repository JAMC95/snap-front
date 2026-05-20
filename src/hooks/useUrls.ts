import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { urlsApi } from '@/api/urls.api';
import { useToast } from '@/hooks/useToast';
import { analyticsQueryKeys } from '@/hooks/useAnalytics';
import type { CreateUrlRequest } from '@/types/url.types';

export const urlsQueryKeys = {
  all: ['urls'] as const,
  list: () => [...urlsQueryKeys.all, 'list'] as const,
};

export function useUrls() {
  return useQuery({
    queryKey: urlsQueryKeys.list(),
    queryFn: urlsApi.list,
  });
}

export function useCreateUrl() {
  const qc = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: (data: CreateUrlRequest) => urlsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: urlsQueryKeys.all });
      qc.invalidateQueries({ queryKey: analyticsQueryKeys.all });
      toast('URL shortened!');
    },
  });
}

export function useDeleteUrl() {
  const qc = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: (code: string) => urlsApi.remove(code),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: urlsQueryKeys.all });
      qc.invalidateQueries({ queryKey: analyticsQueryKeys.all });
      toast('URL deleted.');
    },
  });
}
