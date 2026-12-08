import { useQuery } from '@tanstack/react-query';
import { Link, useLocation } from 'react-router-dom';
import { apiFetch } from '@/shared/api/client';
import { eur } from '@/features/shop/ProductCard';

interface Step { key: string; label: string }
interface Order {
  id: string;
  createdAt: string;
  totalEur: number;
  shippingEur: number;
  paymentRef: string;
  status: Step;
  steps: Step[];
  items: { productId: string; name: string; size: string; priceEur: number; supplierOrderRef: string }[];
}

export function OrdersPage() {
  const justPaid = Boolean((useLocation().state as { justPaid?: boolean } | null)?.justPaid);
  const orders = useQuery({ queryKey: ['orders'], queryFn: () => apiFetch<Order[]>('/v1/orders'), refetchInterval: 5000 });

  return (
    <section className="flex flex-col gap-3.5 pt-2">
      <h1 className="text-xl font-bold">Mis pedidos</h1>
      {justPaid && (
        <p role="status" className="rounded-[22px] bg-blush p-3 text-sm font-semibold text-pink">
          ¡Pago simulado aprobado! Ya puedes compartir tu look desde el probador.
        </p>
      )}
      {orders.data?.length === 0 && (
        <p className="text-sm text-muted">Aún no tienes pedidos. <Link to="/tienda" className="font-semibold text-purple">Ir a la tienda</Link></p>
      )}
      {(orders.data ?? []).map((o) => {
        const currentIndex = o.steps.findIndex((s) => s.key === o.status.key);
        return (
          <article key={o.id} className="flex flex-col gap-2 rounded-[22px] bg-card p-4 shadow-soft">
            <div className="flex justify-between text-sm">
              <strong>Pedido {o.id.slice(0, 8)}</strong>
              <span className="font-bold text-pink">{eur(o.totalEur)}</span>
            </div>
            <ul className="text-sm text-muted">
              {o.items.map((i) => <li key={i.productId}>{i.name} · talla {i.size}</li>)}
            </ul>
            <ol className="flex gap-1.5" aria-label="Seguimiento">
              {o.steps.map((s, idx) => (
                <li key={s.key} className={`h-1.5 flex-1 rounded-full ${idx <= currentIndex ? 'bg-btn' : 'bg-line'}`} title={s.label} />
              ))}
            </ol>
            <p className="inline-block bg-text-grad bg-clip-text text-base font-bold text-transparent">{o.status.label}</p>
            <p className="text-[11px] text-muted">Pago {o.paymentRef} · Ref. proveedor {o.items[0]?.supplierOrderRef}</p>
          </article>
        );
      })}
    </section>
  );
}
