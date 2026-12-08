import { useRef, useState } from 'react';
import { ApiError, imgSrc } from '@/shared/api/client';
import { usePhotos, useUploadPhoto } from '@/features/profile/api';
import { Button } from '@/shared/ui/Button';
import { validateImageFile } from '../flow';

interface Props {
  selectedId: string | null;
  onSelect: (id: string, url: string) => void;
  onContinue: () => void;
}

export function GalleryScreen({ selectedId, onSelect, onContinue }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const photos = usePhotos();
  const upload = useUploadPhoto();
  const [error, setError] = useState<string | null>(null);

  const add = (files: File[]) => {
    setError(null);
    for (const f of files) {
      const problem = validateImageFile(f);
      if (problem) setError(`${f.name}: ${problem}`);
      else
        upload.mutate(f, {
          onSuccess: (p) => onSelect(p.id, imgSrc(p.imageUrl)),
          onError: (e) => setError(e instanceof ApiError ? e.message : 'No se pudo subir la foto.'),
        });
    }
  };

  return (
    <section className="flex flex-1 flex-col gap-3.5 pt-2" aria-labelledby="t-gallery">
      <div>
        <h1 id="t-gallery" className="text-xl font-bold">Elige tu foto</h1>
        <p className="mt-0.5 text-[13px] leading-[19px] text-muted">Con cuerpo entero y buena luz, ¡queda perfecto!</p>
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
        onChange={(e) => { add(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      <div className="grid grid-cols-2 gap-3 min-[900px]:grid-cols-4">
        {(photos.data ?? []).map((p) => {
          const selected = p.id === selectedId;
          return (
            <button key={p.id} type="button" aria-pressed={selected} aria-label={`Foto ${p.name}`}
              onClick={() => onSelect(p.id, imgSrc(p.imageUrl))}
              className={`relative aspect-[3/4] overflow-hidden rounded-[22px] shadow-soft ${selected ? 'bg-ring p-[3px]' : ''}`}>
              <img src={imgSrc(p.imageUrl)} alt="" className={`h-full w-full object-cover ${selected ? 'rounded-[19px]' : ''}`} />
              {selected && (
                <span className="absolute right-2.5 top-2.5 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-btn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A1A2E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
                </span>
              )}
            </button>
          );
        })}
        <button type="button" onClick={() => input.current?.click()} disabled={upload.isPending}
          className="flex aspect-[3/4] flex-col items-center justify-center gap-1.5 rounded-[22px] border-2 border-dashed border-pink-soft bg-blush text-[13px] font-semibold text-pink">
          <span className="text-3xl leading-none">+</span>{upload.isPending ? 'Subiendo…' : 'Subir foto'}
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-pink">{error}</p>}
      <div className="sticky bottom-[72px] mt-auto flex flex-col gap-2 bg-gradient-to-t from-bg from-70% to-transparent pb-1 pt-4">
        <p className="text-center text-xs text-muted">Tus fotos son privadas, solo para tu prueba.</p>
        <Button disabled={!selectedId} onClick={onContinue}>Usar esta foto</Button>
      </div>
    </section>
  );
}
