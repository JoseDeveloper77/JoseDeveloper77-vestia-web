import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Product } from './types';

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  priceEur: number;
  size: string;
  sizes: string[];
  imageUrl: string;
}

interface CartState {
  items: CartItem[];
  add: (p: Product, size?: string) => void;
  setSize: (productId: string, size: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const KEY = 'vestia.cart';
const Ctx = createContext<CartState | null>(null);

function load(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as CartItem[];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* sin almacenamiento: el carrito dura lo que dure la pestaña */
    }
  }, [items]);

  const value = useMemo<CartState>(
    () => ({
      items,
      add: (p, size) =>
        setItems((cur) =>
          cur.some((i) => i.productId === p.id)
            ? cur
            : [...cur, { productId: p.id, name: p.name, brand: p.brand, priceEur: p.priceEur,
                size: size ?? p.sizes[Math.min(2, p.sizes.length - 1)] ?? 'M', sizes: p.sizes, imageUrl: p.imageUrl }],
        ),
      setSize: (id, size) => setItems((cur) => cur.map((i) => (i.productId === id ? { ...i, size } : i))),
      remove: (id) => setItems((cur) => cur.filter((i) => i.productId !== id)),
      clear: () => setItems([]),
    }),
    [items],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useCart fuera de CartProvider');
  return v;
}
