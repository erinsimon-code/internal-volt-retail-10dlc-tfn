import type { ReactNode } from 'react';
import type { Shape } from '@/lib/products';
import { Y, CHARCOAL, body } from '@/components/shop/shapesA';

export function shapesB(shape: Shape): ReactNode {
  switch (shape) {
    case 'headphones':
      return (
        <>
          <path d="M38 76a42 42 0 0 1 84 0" fill="none" stroke={Y} strokeWidth="8" strokeLinecap="round" />
          <rect x="28" y="64" width="24" height="42" rx="10" {...body} />
          <rect x="108" y="64" width="24" height="42" rx="10" {...body} />
          <rect x="36" y="76" width="8" height="18" rx="4" fill={Y} />
          <rect x="116" y="76" width="8" height="18" rx="4" fill={Y} />
        </>
      );
    case 'speaker':
      return (
        <>
          <rect x="46" y="20" width="68" height="80" rx="16" {...body} />
          <circle cx="80" cy="62" r="20" fill={CHARCOAL} />
          <circle cx="80" cy="62" r="7" fill={Y} />
          <circle cx="80" cy="34" r="3.5" fill={Y} />
        </>
      );
    case 'watch':
      return (
        <>
          <rect x="62" y="4" width="36" height="112" rx="8" {...body} />
          <rect x="46" y="30" width="68" height="60" rx="16" {...body} />
          <rect x="53" y="37" width="54" height="46" rx="11" fill={CHARCOAL} />
          <path d="M80 48v13l9 6" fill="none" stroke={Y} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'camera':
      return (
        <>
          <rect x="52" y="26" width="26" height="12" rx="3" {...body} />
          <rect x="30" y="34" width="100" height="62" rx="9" {...body} />
          <circle cx="80" cy="65" r="22" fill={CHARCOAL} />
          <circle cx="80" cy="65" r="10" fill={Y} />
          <circle cx="116" cy="46" r="3.5" fill={Y} />
        </>
      );
    case 'mixer':
      return (
        <>
          <rect x="40" y="96" width="80" height="12" rx="4" {...body} />
          <rect x="100" y="42" width="16" height="56" rx="4" {...body} />
          <rect x="38" y="26" width="82" height="26" rx="12" {...body} />
          <path d="M48 66h56v6a28 28 0 0 1-56 0z" fill={Y} />
          <rect x="76" y="52" width="4" height="14" fill={Y} />
        </>
      );
    case 'airfryer':
      return (
        <>
          <rect x="42" y="16" width="76" height="90" rx="18" {...body} />
          <circle cx="80" cy="60" r="22" fill={CHARCOAL} />
          <rect x="66" y="24" width="28" height="5" rx="2.5" fill={Y} />
          <rect x="108" y="62" width="18" height="8" rx="4" fill={Y} />
        </>
      );
    case 'vacuum':
      return (
        <>
          <circle cx="80" cy="62" r="44" {...body} />
          <circle cx="80" cy="62" r="16" fill={CHARCOAL} />
          <circle cx="80" cy="62" r="5" fill={Y} />
          <path d="M44 38a44 44 0 0 1 72 0" fill="none" stroke={Y} strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'doorbell':
      return (
        <>
          <rect x="56" y="12" width="48" height="96" rx="16" {...body} />
          <circle cx="80" cy="40" r="12" fill={CHARCOAL} />
          <circle cx="80" cy="40" r="4.5" fill={Y} />
          <circle cx="80" cy="86" r="9" fill={Y} />
        </>
      );
    default:
      return null;
  }
}
