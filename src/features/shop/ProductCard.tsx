import { imgSrc } from '@/shared/api/client';
import { useCart } from './cart';
import { useToggleTryOn } from './api';
import type { Product } from './types';

export const eur = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;

interface Props {
  product: Product;
  marked: boolean;
}

export function ProductCard({ product, marked }: Props) {
  const toggle = useToggleTryOn();
  const cart = useCart();
  const inCart = cart.items.some((i) => i.productId === product.id);
  return (
    <article className="flex flex-col overflow-hidden rounded-[22px] bg-card shadow-soft">
      <div className="relative aspect-[3/4] bg-blush">
        <img src={imgSrc(product.imageUrl)} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
        {marked && (
          <span className="absolute left-2 top-2 rounded-full bg-btn px-2.5 py-1 text-[11px] font-bold text-plum">
            Para probar
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{product.brand}</p>
        <h3 className="text-sm font-semibold leading-snug">{product.name}</h3>
        <p className="text-sm font-bold text-pink">{eur(product.priceEur)}</p>
        <button
          type="button"
          aria-pressed={marked}
          disabled={toggle.isPending}
          onClick={() => toggle.mutate({ productId: product.id, on: !marked })}
          className={`mt-1 min-h-11 rounded-full text-[13px] font-semibold ${
            marked ? 'bg-btn text-plum' : 'border-[1.5px] border-pink-soft text-pink'
          }`}
        >
          {marked ? '✓ Quiero probármelo' : 'Quiero probármelo'}
        </button>
        <button
          type="button"
          disabled={inCart}
          onClick={() => cart.add(product)}
          className="min-h-11 rounded-full text-[13px] font-semibold text-purple disabled:opacity-60"
        >
          {inCart ? 'En la bolsa' : 'Añadir a la bolsa'}
        </button>
      </div>
    </article>
  );
}
