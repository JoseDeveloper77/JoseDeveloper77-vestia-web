import { useMutation, useQuery } from '@tanstack/react-query';
import { apiBlobUrl } from '@/shared/api/client';
import { createFittingFromLibrary, getComment, getFitting } from './api';
import { isFinal } from './status';

export const useCreateFitting = () => useMutation({ mutationFn: createFittingFromLibrary });

export function useFitting(id: string | undefined) {
  return useQuery({
    queryKey: ['fitting', id],
    queryFn: () => getFitting(id as string),
    enabled: Boolean(id),
    refetchInterval: (q) => (q.state.data && isFinal(q.state.data.status) ? false : 2000),
  });
}

export function useResultImage(resultUrl: string | null | undefined) {
  return useQuery({
    queryKey: ['fitting-result', resultUrl],
    queryFn: () => apiBlobUrl(resultUrl as string),
    enabled: Boolean(resultUrl),
    staleTime: Infinity,
  });
}

export const useStylistComment = (fittingId: string | null, occasion: string, productIds: string[]) =>
  useQuery({
    queryKey: ['comment', fittingId],
    queryFn: () => getComment(occasion, productIds),
    enabled: Boolean(fittingId),
    staleTime: Infinity,
  });
