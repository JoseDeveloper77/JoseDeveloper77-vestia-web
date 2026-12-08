import { useState } from 'react';
import { useCategories, useProducts, useTryOnList } from './api';
import { ProductCard } from './ProductCard';

export function ShopPage() {
  const [category, setCategory] = useState<string | null>(null);
  const categories = useCategories();
  const products = useProducts(category);
  const marked = useTryOnList();
  const markedIds = new Set((marked.data ?? []).map((p) => p.id));

  return (
    <section className="flex flex-col gap-3.5" aria-labelledby="t-shop">
      <div className="pt-2">
        <h1 id="t-shop" className="text-xl font-bold">Tienda</h1>
        <p className="text-[13px] text-muted">Marca lo que quieras probarte y combínalo en el probador.</p>
      </div>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1" role="group" aria-label="Categorías">
        {[null, ...(categories.data ?? [])].map((c) => (
          <button
            key={c ?? 'todas'}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${
              category === c ? 'bg-btn text-plum' : 'border border-line bg-card text-muted'
            }`}
          >
            {c ?? 'Todas'}
          </button>
        ))}
      </div>
      {products.isLoading && <p className="text-sm text-muted">Cargando productos…</p>}
      {products.isError && <p role="alert" className="text-sm text-pink">No se pudo cargar la tienda. ¿Está el servidor en marcha?</p>}
      <div className="grid grid-cols-2 gap-3 min-[900px]:grid-cols-4">
        {(products.data ?? []).map((p) => (
          <ProductCard key={p.id} product={p} marked={markedIds.has(p.id)} />
        ))}
      </div>
    </section>
  );
}
