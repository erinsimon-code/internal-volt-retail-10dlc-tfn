import type { Metadata } from 'next';
import { LegalLayout, Callout, A } from '@/components/legal/LegalUI';
import SmsDetails from '@/components/legal/SmsDetails';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'SMS Policy' };

export default function SmsPolicyPage() {
  return (
    <LegalLayout title="SMS Policy">
      <SmsDetails level="h2" />
      <Callout>{siteConfig.disclaimer}</Callout>
      <p className="text-sm">
        See also our <A href="/terms">Terms of Service</A> and <A href="/privacy">Privacy Policy</A>.
      </p>
    </LegalLayout>
  );
}
