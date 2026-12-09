import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch, apiJson } from '@/shared/api/client';
import type { FeedbackReason, StyleAnswers } from './options';

export const useStyleProfile = () =>
  useQuery({ queryKey: ['style'], queryFn: () => apiFetch<{ answers: StyleAnswers | null }>('/v1/me/style') });

export function useSaveStyle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (answers: StyleAnswers) => apiJson<{ answers: StyleAnswers }>('/v1/me/style', 'PUT', answers),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['style'] }),
  });
}

export function useDeleteStyle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => apiFetch<void>('/v1/me/style', { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['style'] }),
  });
}

export const useStyleFeedback = () =>
  useMutation({
    mutationFn: (f: { productId: string; verdict: 'like' | 'dislike'; reason?: FeedbackReason }) =>
      apiJson<{ suggestion: string | null }>('/v1/me/style/feedback', 'POST', f),
  });
