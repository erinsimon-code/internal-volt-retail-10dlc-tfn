import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

const TRANSACTIONAL_TEXT = `I agree to receive order and account notification text messages from ${siteConfig.brandName} at the mobile number provided, such as order confirmations and shipping updates. Message frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to cancel. Consent is optional and not a condition of purchase. See our`;

const PROMOTIONAL_TEXT = `I agree to receive promotional marketing text messages from ${siteConfig.brandName} at the mobile number provided, such as weekly deals and new arrivals. Message frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to cancel. Consent is optional and not a condition of purchase. See our`;

type Props = {
  smsTransactional: boolean;
  smsPromotional: boolean;
  termsAccepted: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const boxStyle = { background: 'var(--volt-white)', border: '1px solid var(--volt-light-gray)' };
const checkboxStyle = { accentColor: '#000000', width: 20, height: 20, marginTop: 2, flexShrink: 0 } as const;
const labelColor = { color: 'var(--volt-ink)' };

// Links open in the same tab (no target attribute).
function TermsPrivacyLinks() {
  return (
    <>
      <Link href="/terms" className="link-ink">Terms of Service</Link> and{' '}
      <Link href="/privacy" className="link-ink">Privacy Policy</Link>.
    </>
  );
}

export default function ConsentFields({ smsTransactional, smsPromotional, termsAccepted, onChange }: Props) {
  return (
    <>
      <div className="space-y-3">
        <h3 className="text-sm font-bold" style={{ color: 'var(--volt-black)' }}>Text message preferences (optional)</h3>

        <div className="rounded-xl p-4" style={boxStyle}>
          <div className="flex items-start gap-3">
            <input type="checkbox" id="smsTransactional" name="smsTransactional" checked={smsTransactional} onChange={onChange} style={checkboxStyle} />
            <label htmlFor="smsTransactional" className="text-sm leading-6" style={labelColor}>
              <strong>Transactional Account Notifications:</strong> {TRANSACTIONAL_TEXT} <TermsPrivacyLinks />
            </label>
          </div>
        </div>

        <div className="rounded-xl p-4" style={boxStyle}>
          <div className="flex items-start gap-3">
            <input type="checkbox" id="smsPromotional" name="smsPromotional" checked={smsPromotional} onChange={onChange} style={checkboxStyle} />
            <label htmlFor="smsPromotional" className="text-sm leading-6" style={labelColor}>
              <strong>Promotional Marketing:</strong> {PROMOTIONAL_TEXT} <TermsPrivacyLinks />
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-xl p-4" style={boxStyle}>
        <div className="flex items-start gap-3">
          <input type="checkbox" id="termsAccepted" name="termsAccepted" required checked={termsAccepted} onChange={onChange} style={checkboxStyle} />
          <label htmlFor="termsAccepted" className="text-sm leading-6" style={labelColor}>
            I agree to the <Link href="/terms" className="link-ink">Terms of Service</Link> and{' '}
            <Link href="/privacy" className="link-ink">Privacy Policy</Link>.
          </label>
        </div>
      </div>
    </>
  );
}
