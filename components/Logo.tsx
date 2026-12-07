import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

// Original lightning-bolt mark (drawn for this site). Yellow, for use on black/charcoal only.
export function BoltIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z" fill="#FFEB3B" />
    </svg>
  );
}

// Text wordmark: white bold Inter + small yellow bolt. Always sits on a black background.
export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const fontSize = size === 'lg' ? 26 : size === 'sm' ? 18 : 22;
  const boltSize = size === 'lg' ? 26 : size === 'sm' ? 18 : 22;

  return (
    <Link href="/" aria-label={`${siteConfig.brandName} home`} className="inline-flex items-center gap-1.5 flex-shrink-0">
      <BoltIcon size={boltSize} />
      <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize, letterSpacing: '-0.02em', lineHeight: 1 }}>
        {siteConfig.brandName}
      </span>
    </Link>
  );
}
