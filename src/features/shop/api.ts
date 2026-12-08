import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/shared/api/client';
import type { Product } from './types';

export const useProducts = (category: string | null) =>
  useQuery({
    queryKey: ['products', category],
    queryFn: () => apiFetch<Product[]>(`/v1/catalog/products${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  });

export const useCategories = () =>
  useQuery({ queryKey: ['categories'], queryFn: () => apiFetch<string[]>('/v1/catalog/categories') });

export const useTryOnList = () =>
  useQuery({ queryKey: ['tryon-list'], queryFn: () => apiFetch<Product[]>('/v1/me/tryon-list') });

export function useToggleTryOn() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ productId, on }: { productId: string; on: boolean }) =>
      apiFetch<void>(`/v1/me/tryon-list/${productId}`, { method: on ? 'PUT' : 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tryon-list'] }),
  });
}

export const usePaidProducts = () =>
  useQuery({ queryKey: ['paid-products'], queryFn: () => apiFetch<string[]>('/v1/orders/paid-products') });
