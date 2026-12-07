import Link from 'next/link';
import ProductArt from '@/components/shop/ProductArt';
import { formatPrice, type Product } from '@/lib/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-2xl overflow-hidden flex flex-col" style={{ background: 'var(--volt-white)', border: '1px solid var(--volt-light-gray)' }}>
      <ProductArt shape={product.shape} label={product.name} />
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--volt-gray)' }}>{product.category}</p>
        <h3 className="mt-1 text-base font-bold" style={{ color: 'var(--volt-ink)' }}>{product.name}</h3>
        <p className="mt-1 text-sm" style={{ color: 'var(--volt-gray)' }}>{product.options}</p>
        <p className="mt-3 text-xl font-extrabold" style={{ color: 'var(--volt-black)' }}>{formatPrice(product.price)}</p>
        <Link href="/product" className="btn-yellow mt-4 px-4 py-2.5 rounded-lg text-sm text-center">View</Link>
      </div>
    </article>
  );
}
