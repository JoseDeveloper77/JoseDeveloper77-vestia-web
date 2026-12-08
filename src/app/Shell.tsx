import { NavLink, Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { useCart } from '@/features/shop/cart';
import { Logo } from '@/shared/ui/Logo';

const TABS = [
  { to: '/tienda', label: 'Tienda', icon: '🛍' },
  { to: '/asesor', label: 'Asesora', icon: '✨' },
  { to: '/probador', label: 'Probador', icon: '👗' },
  { to: '/perfil', label: 'Perfil', icon: '👤' },
  { to: '/pedidos', label: 'Pedidos', icon: '📦' },
];

export function Shell() {
  const { user, loading } = useAuth();
  const cart = useCart();
  if (loading) return <p className="p-8 text-center text-sm text-muted">Cargando…</p>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="mx-auto min-h-screen w-full max-w-[480px] px-5 pb-24 min-[900px]:max-w-[1100px]">
      <header className="flex items-center justify-between pt-3.5">
        <Logo />
        <Link to="/carrito" aria-label={`Bolsa, ${cart.items.length} artículos`}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-pink-soft text-lg">
          🛒
          {cart.items.length > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-btn px-1 text-[11px] font-bold text-plum">
              {cart.items.length}
            </span>
          )}
        </Link>
      </header>
      <main><Outlet /></main>
      <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card/95 backdrop-blur">
        <ul className="mx-auto flex max-w-[480px] min-[900px]:max-w-[1100px]">
          {TABS.map((t) => (
            <li key={t.to} className="flex-1">
              <NavLink to={t.to}
                className={({ isActive }) =>
                  `flex min-h-[60px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${isActive ? 'text-pink' : 'text-muted'}`}>
                <span aria-hidden="true" className="text-lg leading-none">{t.icon}</span>{t.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
