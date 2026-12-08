import { apiFetch, apiJson } from '@/shared/api/client';
import type { Fitting } from './types';

export interface LibraryFittingInput {
  photoId: string;
  garments: { source: 'product' | 'own'; id: string }[];
  prompt: string;
}

export const createFittingFromLibrary = (input: LibraryFittingInput): Promise<Fitting> =>
  apiJson<Fitting>('/v1/fittings/from-library', 'POST', {
    photoId: input.photoId,
    garments: input.garments,
    ...(input.prompt.trim() ? { prompt: input.prompt.trim() } : {}),
  });

export const getFitting = (id: string): Promise<Fitting> => apiFetch<Fitting>(`/v1/fittings/${id}`);

export const getComment = (occasion: string, productIds: string[]): Promise<{ comment: string }> =>
  apiJson<{ comment: string }>('/v1/stylist/comment', 'POST', { occasion, productIds });
