import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'About' };

const POINTS = [
  { title: 'Shipping', body: 'Free shipping on orders over $49.' },
  { title: '30-day returns', body: 'Not right? Return it within 30 days.' },
  { title: 'Optional financing', body: 'At checkout you can pay in full or choose an optional pay-over-time plan from a third-party financing partner, subject to approval.' },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="dark-surface py-14 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--volt-black)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold" style={{ color: '#FFFFFF' }}>About {siteConfig.brandName}</h1>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-8" style={{ color: 'var(--volt-ink)' }}>
            {siteConfig.brandName} is {siteConfig.legalEntity}&apos;s online store for brand-new electronics and home goods, including phones, TVs, computing, audio, gaming, kitchen, smart home, home and tools. Create an account to order, then pay in full or choose an optional financing plan at checkout.
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {POINTS.map((p) => (
              <div key={p.title} className="rounded-2xl p-6" style={{ background: 'var(--volt-white)', border: '1px solid var(--volt-light-gray)' }}>
                <h2 className="text-lg font-bold mb-2" style={{ color: 'var(--volt-black)' }}>{p.title}</h2>
                <p className="text-sm leading-6" style={{ color: 'var(--volt-gray)' }}>{p.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-6" style={{ color: 'var(--volt-gray)' }}>{siteConfig.financingNote}</p>
        </div>
      </section>
    </SiteShell>
  );
}
