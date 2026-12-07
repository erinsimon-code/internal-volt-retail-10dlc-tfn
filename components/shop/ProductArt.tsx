import type { Shape } from '@/lib/products';
import { shapesA } from '@/components/shop/shapesA';
import { shapesB } from '@/components/shop/shapesB';

export default function ProductArt({ shape, label }: { shape: Shape; label: string }) {
  return (
    <div className="aspect-[4/3] w-full flex items-center justify-center" style={{ background: 'var(--volt-charcoal)' }}>
      <svg viewBox="0 0 160 120" className="w-full h-full p-3" role="img" aria-label={`${label} illustration`}>
        {shapesA(shape) ?? shapesB(shape)}
      </svg>
    </div>
  );
}
