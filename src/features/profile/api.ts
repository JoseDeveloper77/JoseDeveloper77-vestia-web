import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/shared/api/client';

export interface Photo { id: string; name: string; imageUrl: string }
export interface Garment extends Photo { kind: 'top' | 'bottom' | 'dress' | 'outerwear' }

export const KIND_LABEL: Record<Garment['kind'], string> = {
  top: 'Parte de arriba',
  bottom: 'Parte de abajo',
  dress: 'Vestido',
  outerwear: 'Abrigo o chaqueta',
};

export const usePhotos = () => useQuery({ queryKey: ['photos'], queryFn: () => apiFetch<Photo[]>('/v1/me/photos') });
export const useGarments = () => useQuery({ queryKey: ['garments'], queryFn: () => apiFetch<Garment[]>('/v1/me/garments') });

export function useUploadPhoto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => {
      const form = new FormData();
      form.append('file', file);
      form.append('name', file.name);
      return apiFetch<Photo>('/v1/me/photos', { method: 'POST', body: form });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['photos'] }),
  });
}

export function useUploadGarment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ file, kind }: { file: File; kind: Garment['kind'] }) => {
      const form = new FormData();
      form.append('file', file);
      form.append('name', file.name);
      form.append('kind', kind);
      return apiFetch<Garment>('/v1/me/garments', { method: 'POST', body: form });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['garments'] }),
  });
}

export function useDeleteItem(kind: 'photos' | 'garments') {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiFetch<void>(`/v1/me/${kind}/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [kind] }),
  });
}
