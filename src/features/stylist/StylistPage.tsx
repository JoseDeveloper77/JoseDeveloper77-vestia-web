import { useMutation } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiJson, imgSrc } from '@/shared/api/client';
import { useTryOnList, useToggleTryOn } from '@/features/shop/api';
import { eur } from '@/features/shop/ProductCard';
import type { Product } from '@/features/shop/types';

interface Suggestion {
  occasion: { key: string; label: string };
  message: string;
  groups: { category: string; products: Product[] }[];
  look: Product[];
}

const EXAMPLES = ['Quiero algo para una boda', 'Una fiesta de verano', 'Una cena romántica', 'Ropa para la oficina'];

export function StylistPage() {
  const [prompt, setPrompt] = useState('');
  const nav = useNavigate();
  const toggle = useToggleTryOn();
  const marked = useTryOnList();
  const markedIds = new Set((marked.data ?? []).map((p) => p.id));
  const ask = useMutation({ mutationFn: (text: string) => apiJson<Suggestion>('/v1/stylist/suggest', 'POST', { prompt: text }) });
  const r = ask.data;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) ask.mutate(prompt.trim());
  };

  const tryLook = async () => {
    if (!r) return;
    await Promise.all(r.look.filter((p) => !markedIds.has(p.id)).map((p) => toggle.mutateAsync({ productId: p.id, on: true })));
    nav('/probador', { state: { productIds: r.look.map((p) => p.id), occasion: r.occasion.key } });
  };

  return (
    <section className="flex flex-col gap-3.5 pt-2">
      <div>
        <h1 className="text-xl font-bold">Asesora de imagen</h1>
        <p className="text-[13px] text-muted">Cuéntame para qué lo necesitas y busco en el proveedor.</p>
      </div>
      <form onSubmit={submit} className="flex flex-col gap-2">
        <label htmlFor="ask" className="sr-only">¿Qué buscas?</label>
        <textarea id="ask" rows={2} maxLength={300} value={prompt} onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ej.: quiero algo para una boda de verano"
          className="rounded-[22px] border border-line bg-card p-3 text-sm" />
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button key={ex} type="button" onClick={() => { setPrompt(ex); ask.mutate(ex); }}
              className="min-h-11 rounded-full border border-line bg-card px-3 text-xs font-semibold text-muted">{ex}</button>
          ))}
        </div>
        <button type="submit" disabled={ask.isPending || !prompt.trim()}
          className="min-h-[52px] rounded-full bg-btn text-base font-bold text-plum shadow-btn disabled:opacity-50">
          {ask.isPending ? 'Buscando…' : 'Pedir consejo'}
        </button>
      </form>

      {r && (
        <div className="flex flex-col gap-3" aria-live="polite">
          <div className="rounded-[22px] bg-blush p-4 text-sm"><span className="font-bold text-pink">Tu asesora: </span>{r.message}</div>
          {r.look.length > 0 && (
            <div className="flex flex-col gap-2 rounded-[22px] bg-card p-4 shadow-soft">
              <h2 className="text-base font-bold">Look sugerido</h2>
              <div className="flex gap-2">
                {r.look.map((p) => (
                  <img key={p.id} src={imgSrc(p.imageUrl)} alt={p.name} className="h-28 w-[84px] rounded-[14px] object-cover" />
                ))}
              </div>
              <button type="button" onClick={() => void tryLook()}
                className="min-h-[52px] rounded-full bg-btn text-base font-bold text-plum shadow-btn">Probarme este look</button>
            </div>
          )}
          {r.groups.map((g) => (
            <div key={g.category} className="flex flex-col gap-2">
              <h2 className="text-sm font-bold">{g.category}</h2>
              <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
                {g.products.map((p) => {
                  const on = markedIds.has(p.id);
                  return (
                    <div key={p.id} className="flex w-36 shrink-0 flex-col gap-1">
                      <img src={imgSrc(p.imageUrl)} alt={p.name} className="aspect-[3/4] rounded-[18px] object-cover shadow-soft" />
                      <p className="text-xs font-semibold leading-tight">{p.name}</p>
                      <p className="text-xs font-bold text-pink">{eur(p.priceEur)}</p>
                      <button type="button" aria-pressed={on} onClick={() => toggle.mutate({ productId: p.id, on: !on })}
                        className={`min-h-11 rounded-full text-xs font-semibold ${on ? 'bg-btn text-plum' : 'border-[1.5px] border-pink-soft text-pink'}`}>
                        {on ? '✓ Para probar' : 'Quiero probármelo'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
