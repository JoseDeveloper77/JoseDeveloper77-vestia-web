import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { imgSrc } from '@/shared/api/client';
import { useCart } from '@/features/shop/cart';
import { usePaidProducts, useTryOnList } from '@/features/shop/api';
import { Button } from '@/shared/ui/Button';
import { TopBar } from '@/shared/ui/TopBar';
import type { GarmentChoice } from '../flow';
import { useFitting, useResultImage, useStylistComment } from '../hooks';

interface Props {
  fittingId: string;
  photoUrl: string;
  garments: GarmentChoice[];
  occasion: string;
  onBack: () => void;
  onRestart: () => void;
}

const NETWORKS = ['Instagram', 'WhatsApp estado', 'Otras redes'];

export function ResultScreen({ fittingId, photoUrl, garments, occasion, onBack, onRestart }: Props) {
  const nav = useNavigate();
  const cart = useCart();
  const fitting = useFitting(fittingId);
  const result = useResultImage(fitting.data?.resultUrl);
  const [showOriginal, setShowOriginal] = useState(false);

  const productChoices = garments.filter((g) => g.source === 'product');
  const comment = useStylistComment(fittingId, occasion, productChoices.map((g) => g.id));
  const marked = useTryOnList();
  const paidList = usePaidProducts();

  // Regla: compartir solo cuando todas las prendas de la tienda del look están pagadas.
  const paid = productChoices.length > 0 && productChoices.every((g) => (paidList.data ?? []).includes(g.id));
  const src = showOriginal ? photoUrl : (result.data ?? null);

  const buy = () => {
    for (const g of productChoices) {
      const product = (marked.data ?? []).find((p) => p.id === g.id);
      if (product) cart.add(product);
    }
    nav('/carrito');
  };

  return (
    <section className="flex flex-1 flex-col" aria-label="Tu look">
      <TopBar title="Tu look" onBack={onBack} />
      <div className="flex flex-1 flex-col gap-3.5 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-8">
        <div className="relative aspect-[3/4] max-h-[58vh] w-full overflow-hidden rounded-[28px] bg-blush shadow-soft min-[900px]:max-h-[74vh] min-[900px]:min-w-0 min-[900px]:flex-[1.1]">
          {src ? (
            <img src={src} alt={showOriginal ? 'Tu foto original' : 'Resultado'} className="h-full w-full object-cover object-top" />
          ) : (
            <p className="p-6 text-sm text-muted">Cargando resultado…</p>
          )}
          <div role="group" aria-label="Ver" className="absolute bottom-3 left-1/2 flex -translate-x-1/2 rounded-full bg-white/95 p-[3px]">
            {[{ label: 'Resultado', original: false }, { label: 'Original', original: true }].map((o) => (
              <button key={o.label} type="button" aria-pressed={showOriginal === o.original} onClick={() => setShowOriginal(o.original)}
                className={`min-h-11 rounded-full px-[18px] text-sm font-semibold ${showOriginal === o.original ? 'bg-btn text-plum' : ''}`}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 min-[900px]:sticky min-[900px]:top-3 min-[900px]:max-w-[420px] min-[900px]:flex-1">
          <div className="rounded-[22px] bg-blush p-4 text-sm" aria-live="polite">
            <span className="font-bold text-pink">Tu asesora: </span>
            {comment.data?.comment ?? 'Mirando cómo te queda…'}
          </div>
          <div className="flex flex-wrap gap-2">
            {garments.map((g) => (
              <span key={g.key} className="inline-flex items-center rounded-full border border-line bg-card p-1">
                <img src={imgSrc(g.imageUrl)} alt={g.name} className="h-8 w-8 rounded-full object-cover" />
              </span>
            ))}
          </div>
          {productChoices.length > 0 && <Button onClick={buy}>Comprar el conjunto</Button>}
          {result.data && (
            <a href={result.data} download="vestia-look.png"
              className="flex min-h-[48px] w-full items-center justify-center rounded-full border-[1.5px] border-pink-soft bg-card text-sm font-semibold text-pink">
              Descargar mi look
            </a>
          )}
          <div role="group" aria-label="Compartir" aria-describedby="share-hint">
            <p id="share-hint" className="mb-1.5 text-xs text-muted">
              {paid ? '¡Pagado! Ya puedes compartir tu look.' : 'Compartir se activa cuando pagues la prenda.'}
            </p>
            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
              {NETWORKS.map((net) => (
                <Button key={net} variant="ghost" disabled={!paid}>{net}</Button>
              ))}
            </div>
          </div>
          <Button variant="ghost" onClick={onBack}>Cambiar prendas</Button>
          <Button variant="link" onClick={onRestart}>Probar otra foto</Button>
          <p className="text-center text-[11px] text-muted">Simulación orientativa: el ajuste real puede variar.</p>
        </div>
      </div>
    </section>
  );
}
