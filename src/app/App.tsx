import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/features/auth/AuthContext';
import { LoginPage } from '@/features/auth/LoginPage';
import { FittingFlow } from '@/features/fitting/FittingFlow';
import { OrdersPage } from '@/features/orders/OrdersPage';
import { ProfilePage } from '@/features/profile/ProfilePage';
import { CartProvider } from '@/features/shop/cart';
import { CartPage } from '@/features/shop/CartPage';
import { ShopPage } from '@/features/shop/ShopPage';
import { StylistPage } from '@/features/stylist/StylistPage';
import { Shell } from './Shell';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route element={<Shell />}>
                <Route path="/tienda" element={<ShopPage />} />
                <Route path="/asesor" element={<StylistPage />} />
                <Route path="/probador" element={<FittingFlow />} />
                <Route path="/perfil" element={<ProfilePage />} />
                <Route path="/carrito" element={<CartPage />} />
                <Route path="/pedidos" element={<OrdersPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/tienda" replace />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
