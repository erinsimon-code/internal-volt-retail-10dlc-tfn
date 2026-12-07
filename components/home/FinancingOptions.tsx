import { siteConfig } from '@/lib/siteConfig';

export default function FinancingOptions() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto rounded-2xl p-6 sm:p-8" style={{ background: 'var(--volt-white)', border: '1px solid var(--volt-light-gray)', borderLeft: '6px solid var(--volt-black)' }}>
        <h2 className="text-xl font-extrabold mb-2" style={{ color: 'var(--volt-black)' }}>Financing options</h2>
        <p className="text-sm leading-6" style={{ color: 'var(--volt-gray)' }}>{siteConfig.financingNote}</p>
      </div>
    </section>
  );
}
