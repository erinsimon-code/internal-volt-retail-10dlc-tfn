'use client';

import { useState } from 'react';
import ProductCard from '@/components/shop/ProductCard';
import { PRODUCTS, SHOP_FILTERS } from '@/lib/products';

export default function ShopGrid() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter by category">
        {SHOP_FILTERS.map((label) => {
          const selected = label === active;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(label)}
              className="px-4 py-2 rounded-full text-sm font-semibold"
              style={
                selected
                  ? { background: 'var(--volt-black)', color: '#FFFFFF', border: '1px solid var(--volt-black)' }
                  : { background: 'var(--volt-white)', color: 'var(--volt-ink)', border: '1px solid var(--volt-light-gray)' }
              }
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
