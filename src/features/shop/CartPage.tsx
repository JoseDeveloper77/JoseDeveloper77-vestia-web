import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiJson, ApiError, imgSrc } from '@/shared/api/client';
import { useAuth } from '@/features/auth/AuthContext';
import { useCart } from './cart';
import { eur } from './ProductCard';

export const SHIPPING_EUR = 12;

export function CartPage() {
  const cart = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const qc = useQueryClient();
  const [fullName, setFullName] = useState(user?.displayName ?? '');
  const [line, setLine] = useState('');
  const [city, setCity] = useState('Caracas');
  const subtotal = cart.items.reduce((s, i) => s + i.priceEur, 0);

  const pay = useMutation({
    mutationFn: () =>
      apiJson('/v1/orders', 'POST', {
        items: cart.items.map((i) => ({ productId: i.productId, size: i.size })),
        address: { fullName, line, city },
      }),
    onSuccess: async () => {
      cart.clear();
      await qc.invalidateQueries({ queryKey: ['paid-products'] });
      nav('/pedidos', { state: { justPaid: true } });
    },
  });

  if (cart.items.length === 0) {
    return (
      <section className="flex flex-col items-center gap-3 pt-16 text-center">
        <p className="text-lg font-bold">Tu bolsa está vacía</p>
        <Link to="/tienda" className="min-h-11 rounded-full bg-btn px-6 py-3 font-bold text-plum">Ir a la tienda</Link>
      </section>
    );
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    pay.mutate();
  };

  return (
    <section className="flex flex-col gap-3.5 pt-2 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:gap-8">
      <div className="flex flex-col gap-3">
        <h1 className="text-xl font-bold">Tu bolsa</h1>
        {cart.items.map((i) => (
          <div key={i.productId} className="flex gap-3 rounded-[22px] bg-card p-3 shadow-soft">
            <img src={imgSrc(i.imageUrl)} alt="" className="h-24 w-[72px] rounded-[14px] object-cover" />
            <div className="flex flex-1 flex-col gap-1">
              <p className="text-[11px] font-semibold uppercase text-muted">{i.brand}</p>
              <p className="text-sm font-semibold">{i.name}</p>
              <label className="flex items-center gap-2 text-xs text-muted">
                Talla
                <select value={i.size} onChange={(e) => cart.setSize(i.productId, e.target.value)}
                  className="min-h-9 rounded-full border border-line bg-bg px-3 text-sm text-plum">
                  {i.sizes.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <p className="text-sm font-bold text-pink">{eur(i.priceEur)}</p>
            </div>
            <button type="button" onClick={() => cart.remove(i.productId)} aria-label={`Quitar ${i.name}`}
              className="h-11 w-11 self-start text-xl text-muted">×</button>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex flex-col gap-3 rounded-[28px] bg-card p-5 shadow-soft min-[900px]:self-start">
        <h2 className="text-base font-bold">Envío (ficticio)</h2>
        <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nombre completo"
          aria-label="Nombre completo" className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm" />
        <input required value={line} onChange={(e) => setLine(e.target.value)} placeholder="Dirección"
          aria-label="Dirección" className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm" />
        <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ciudad"
          aria-label="Ciudad" className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm" />
        <dl className="text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{eur(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Envío</dt><dd>{eur(SHIPPING_EUR)}</dd></div>
          <div className="mt-1 flex justify-between text-base font-bold"><dt>Total</dt><dd>{eur(subtotal + SHIPPING_EUR)}</dd></div>
        </dl>
        {pay.isError && (
          <p role="alert" className="text-sm text-pink">
            {pay.error instanceof ApiError ? pay.error.message : 'No se pudo completar el pedido.'}
          </p>
        )}
        <button type="submit" disabled={pay.isPending}
          className="min-h-[52px] rounded-full bg-btn text-base font-bold text-plum shadow-btn disabled:opacity-50">
          {pay.isPending ? 'Procesando pago…' : 'Pagar (simulado)'}
        </button>
        <p className="text-center text-[11px] text-muted">Demo: no se cobra nada ni se envía nada.</p>
      </form>
    </section>
  );
}
