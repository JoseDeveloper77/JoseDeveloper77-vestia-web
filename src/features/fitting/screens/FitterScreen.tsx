import { Link } from 'react-router-dom';
import { imgSrc } from '@/shared/api/client';
import { useGarments } from '@/features/profile/api';
import { useTryOnList } from '@/features/shop/api';
import { Button } from '@/shared/ui/Button';
import { TopBar } from '@/shared/ui/TopBar';
import { choiceKey, MAX_GARMENTS, type GarmentChoice } from '../flow';

interface Props {
  photoUrl: string;
  selected: GarmentChoice[];
  prompt: string;
  submitting: boolean;
  error: string | null;
  onPrompt: (value: string) => void;
  onToggle: (choice: GarmentChoice) => void;
  onBack: () => void;
  onTry: () => void;
}

export function FitterScreen(p: Props) {
  const list = useTryOnList();
  const own = useGarments();
  const isOn = (key: string) => p.selected.some((g) => g.key === key);

  const options: GarmentChoice[] = [
    ...(list.data ?? []).map((x) => ({ key: choiceKey('product', x.id), source: 'product' as const, id: x.id, name: x.name, imageUrl: x.imageUrl })),
    ...(own.data ?? []).map((x) => ({ key: choiceKey('own', x.id), source: 'own' as const, id: x.id, name: x.name, imageUrl: x.imageUrl })),
  ];

  return (
    <section className="flex flex-1 flex-col" aria-label="Probador">
      <TopBar title="Probador" onBack={p.onBack} />
      <div className="flex flex-1 flex-col gap-3.5 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-8">
        <div className="relative aspect-[3/4] max-h-[50vh] w-full overflow-hidden rounded-[28px] bg-blush shadow-soft min-[900px]:max-h-[72vh] min-[900px]:min-w-0 min-[900px]:flex-[1.1]">
          <img src={p.photoUrl} alt="Tu foto" className="h-full w-full object-cover" />
          <span className="absolute left-3 top-3 rounded-[14px] bg-white/90 px-3 py-1.5 text-xs font-semibold">Tu foto</span>
        </div>
        <div className="flex flex-col gap-3 min-[900px]:sticky min-[900px]:top-3 min-[900px]:max-w-[420px] min-[900px]:flex-1">
          <h2 className="text-[15px] font-semibold">
            Prendas <span className="font-medium text-muted">{p.selected.length} de {MAX_GARMENTS}</span>
          </h2>
          {options.length === 0 && (
            <p className="rounded-[18px] bg-blush p-3 text-sm text-muted">
              Aún no tienes prendas. Marca artículos en la <Link to="/tienda" className="font-semibold text-purple">tienda</Link>,
              pídele un look a la <Link to="/asesor" className="font-semibold text-purple">asesora</Link> o sube las tuyas en tu <Link to="/perfil" className="font-semibold text-purple">perfil</Link>.
            </p>
          )}
          <div className="grid grid-cols-3 gap-2.5">
            {options.map((o) => {
              const on = isOn(o.key);
              return (
                <button key={o.key} type="button" aria-pressed={on} aria-label={o.name} onClick={() => p.onToggle(o)}
                  className={`relative aspect-square overflow-hidden rounded-[18px] shadow-soft ${on ? 'border-[3px] border-pink-soft' : 'border border-line'}`}>
                  <img src={imgSrc(o.imageUrl)} alt="" className="h-full w-full object-cover" />
                  {o.source === 'own' && <span className="absolute bottom-1 left-1 rounded-full bg-white/90 px-1.5 text-[10px] font-semibold">Mía</span>}
                  {on && <span className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-btn text-xs font-bold text-plum">✓</span>}
                </button>
              );
            })}
          </div>
          <label htmlFor="prompt" className="text-xs text-muted">Instrucción opcional</label>
          <input id="prompt" type="text" maxLength={300} value={p.prompt} onChange={(e) => p.onPrompt(e.target.value)}
            placeholder="Ej.: chaqueta abierta" className="min-h-11 w-full rounded-full border border-line bg-card px-4 text-[13px] placeholder:text-muted" />
          {p.error && <p role="alert" className="text-sm text-pink">{p.error}</p>}
          <Button disabled={p.selected.length === 0 || p.submitting} onClick={p.onTry}>
            {p.submitting ? 'Enviando…' : 'Probar conjunto'}
          </Button>
        </div>
      </div>
    </section>
  );
}
