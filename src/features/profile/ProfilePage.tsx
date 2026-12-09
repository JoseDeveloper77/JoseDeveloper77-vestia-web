import { useRef, useState } from 'react';
import { ApiError, imgSrc } from '@/shared/api/client';
import { useAuth } from '@/features/auth/AuthContext';
import { StyleSection } from '@/features/style/StyleSection';
import { KIND_LABEL, useDeleteItem, useGarments, usePhotos, useUploadGarment, useUploadPhoto, type Garment } from './api';

export function ProfilePage() {
  const { user, logout } = useAuth();
  const photos = usePhotos();
  const garments = useGarments();
  const uploadPhoto = useUploadPhoto();
  const uploadGarment = useUploadGarment();
  const delPhoto = useDeleteItem('photos');
  const delGarment = useDeleteItem('garments');
  const photoInput = useRef<HTMLInputElement>(null);
  const garmentInput = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<Garment['kind']>('top');
  const error = [uploadPhoto.error, uploadGarment.error].find(Boolean);

  const pickPhotos = (files: FileList | null) => Array.from(files ?? []).forEach((f) => uploadPhoto.mutate(f));
  const pickGarments = (files: FileList | null) => Array.from(files ?? []).forEach((f) => uploadGarment.mutate({ file: f, kind }));

  return (
    <section className="flex flex-col gap-5 pt-2">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Mi perfil</h1>
          <p className="text-[13px] text-muted">{user?.displayName}</p>
        </div>
        <button type="button" onClick={() => void logout()} className="min-h-11 px-3 text-sm font-semibold text-purple">Salir</button>
      </div>
      <StyleSection />

      {error && <p role="alert" className="text-sm text-pink">{error instanceof ApiError ? error.message : 'No se pudo subir la imagen.'}</p>}

      <div className="flex flex-col gap-2">
        <h2 className="text-base font-bold">Mis fotos</h2>
        <p className="text-xs text-muted">Mejor de cuerpo entero, con buena luz y de frente.</p>
        <input ref={photoInput} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
          onChange={(e) => { pickPhotos(e.target.files); e.target.value = ''; }} />
        <div className="grid grid-cols-3 gap-2.5 min-[900px]:grid-cols-6">
          {(photos.data ?? []).map((p) => (
            <div key={p.id} className="relative aspect-[3/4] overflow-hidden rounded-[18px] shadow-soft">
              <img src={imgSrc(p.imageUrl)} alt={p.name} className="h-full w-full object-cover" />
              <button type="button" aria-label={`Borrar ${p.name}`} onClick={() => delPhoto.mutate(p.id)}
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-lg leading-none">×</button>
            </div>
          ))}
          <button type="button" onClick={() => photoInput.current?.click()} disabled={uploadPhoto.isPending}
            className="flex aspect-[3/4] flex-col items-center justify-center gap-1 rounded-[18px] border-2 border-dashed border-pink-soft bg-blush text-xs font-semibold text-pink">
            <span className="text-2xl leading-none">+</span>{uploadPhoto.isPending ? 'Subiendo…' : 'Subir foto'}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-base font-bold">Mi armario</h2>
        <p className="text-xs text-muted">Prendas que ya tienes, para combinarlas con las de la tienda.</p>
        <label className="flex items-center gap-2 text-xs text-muted">
          Tipo de la próxima prenda
          <select value={kind} onChange={(e) => setKind(e.target.value as Garment['kind'])}
            className="min-h-10 rounded-full border border-line bg-card px-3 text-sm text-plum">
            {Object.entries(KIND_LABEL).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </label>
        <input ref={garmentInput} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
          onChange={(e) => { pickGarments(e.target.files); e.target.value = ''; }} />
        <div className="grid grid-cols-3 gap-2.5 min-[900px]:grid-cols-6">
          {(garments.data ?? []).map((g) => (
            <div key={g.id} className="relative aspect-square overflow-hidden rounded-[18px] shadow-soft">
              <img src={imgSrc(g.imageUrl)} alt={g.name} className="h-full w-full object-cover" />
              <span className="absolute bottom-1 left-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold">{KIND_LABEL[g.kind]}</span>
              <button type="button" aria-label={`Borrar ${g.name}`} onClick={() => delGarment.mutate(g.id)}
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-lg leading-none">×</button>
            </div>
          ))}
          <button type="button" onClick={() => garmentInput.current?.click()} disabled={uploadGarment.isPending}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-[18px] border-2 border-dashed border-pink-soft bg-blush text-xs font-semibold text-pink">
            <span className="text-2xl leading-none">+</span>{uploadGarment.isPending ? 'Subiendo…' : 'Subir prenda'}
          </button>
        </div>
      </div>
    </section>
  );
}
