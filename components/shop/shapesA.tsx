import type { ReactNode } from 'react';
import type { Shape } from '@/lib/products';

// Simple SVG product-shape placeholders in Volt colors (yellow sits on the charcoal panel only).
export const Y = '#FFEB3B';
export const BLACK = '#000000';
export const CHARCOAL = '#23262B';
export const body = { fill: BLACK, stroke: Y, strokeWidth: 2 } as const;

export function shapesA(shape: Shape): ReactNode {
  switch (shape) {
    case 'phone':
      return (
        <>
          <rect x="58" y="10" width="44" height="100" rx="8" {...body} />
          <rect x="63" y="19" width="34" height="78" rx="3" fill={CHARCOAL} />
          <rect x="72" y="102" width="16" height="3" rx="1.5" fill={Y} />
        </>
      );
    case 'tv':
      return (
        <>
          <rect x="18" y="16" width="124" height="76" rx="5" {...body} />
          <rect x="24" y="22" width="112" height="64" rx="2" fill={CHARCOAL} />
          <rect x="34" y="70" width="44" height="5" rx="2.5" fill={Y} />
          <rect x="72" y="92" width="16" height="10" fill={Y} />
          <rect x="52" y="102" width="56" height="5" rx="2.5" fill={Y} />
        </>
      );
    case 'console':
      return (
        <>
          <rect x="48" y="12" width="64" height="96" rx="12" {...body} />
          <rect x="60" y="12" width="8" height="96" fill={Y} />
          <rect x="82" y="30" width="20" height="4" rx="2" fill={CHARCOAL} />
          <circle cx="92" cy="88" r="5" fill={Y} />
        </>
      );
    case 'controller':
      return (
        <>
          <rect x="26" y="38" width="108" height="48" rx="24" {...body} />
          <rect x="46" y="58" width="18" height="5" rx="2" fill={Y} />
          <rect x="52.5" y="51.5" width="5" height="18" rx="2" fill={Y} />
          <circle cx="104" cy="54" r="5.5" fill={Y} />
          <circle cx="116" cy="66" r="5.5" fill={Y} />
        </>
      );
    case 'laptop':
      return (
        <>
          <rect x="34" y="20" width="92" height="60" rx="4" {...body} />
          <rect x="39" y="25" width="82" height="50" rx="2" fill={CHARCOAL} />
          <path d="M18 84h124l-10 14H28z" {...body} />
          <rect x="66" y="88" width="28" height="3" rx="1.5" fill={Y} />
        </>
      );
    case 'keyboard':
      return (
        <>
          <rect x="14" y="40" width="104" height="44" rx="6" {...body} />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
              <rect key={`${row}-${col}`} x={21 + col * 11.5} y={47 + row * 12} width="8" height="8" rx="1.5" fill={Y} />
            )),
          )}
          <rect x="124" y="48" width="24" height="38" rx="12" {...body} />
          <rect x="134" y="54" width="4" height="10" rx="2" fill={Y} />
        </>
      );
    case 'tablet':
      return (
        <>
          <rect x="34" y="14" width="92" height="92" rx="10" {...body} />
          <rect x="41" y="21" width="78" height="78" rx="3" fill={CHARCOAL} />
          <circle cx="80" cy="103" r="2" fill={Y} />
        </>
      );
    default:
      return null;
  }
}
