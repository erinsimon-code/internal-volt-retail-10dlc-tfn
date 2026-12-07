// Single source of truth for brand, company info, domain and shared legal copy.
const BRAND_NAME = 'Volt Retail';
const DOMAIN = 'usevoltretail-template.com';
const LEGAL_ENTITY = 'Volt Labs Inc.';

const sampleMessages: string[] = [
  // 1-3: account / order notifications
  `${BRAND_NAME}: Thanks for signing up for ${BRAND_NAME} texts! Msg frequency varies. Msg & data rates may apply. Reply HELP for help. Reply STOP to opt out.`,
  `${BRAND_NAME}: Your order #10482 is confirmed. We'll text you when it ships. Reply STOP to opt out.`,
  `${BRAND_NAME}: Order #10482 has shipped and should arrive in 3-5 business days. Sign in for details at https://${DOMAIN}/login. Reply STOP to opt out.`,
  // 4-5: promotional
  `${BRAND_NAME}: This week's deals are live. Save on TVs, headphones and kitchen favorites at https://${DOMAIN}. Reply STOP to opt out.`,
  `${BRAND_NAME}: New arrivals just landed in Smart Home and Gaming. Take a look at https://${DOMAIN}/product. Reply STOP to opt out.`,
];

export const siteConfig = {
  brandName: BRAND_NAME,
  domain: DOMAIN,
  websiteUrl: `https://${DOMAIN}`,
  legalEntity: LEGAL_ENTITY,
  address: 'One Williams Center, 12 North Cheyenne Avenue, Tulsa, OK 74103',
  addressLine1: 'One Williams Center, 12 North Cheyenne Avenue',
  addressLine2: 'Tulsa, OK 74103',
  supportEmail: `support@${DOMAIN}`,
  supportPhone: '(918) 219-5721',
  supportPhoneTel: 'tel:+19182195721',
  hours: 'Mon\u2013Fri, 9am\u20135pm ET',
  lastUpdated: 'December 7, 2026',

  // Front-end only company ID accepted by the sign-up form
  demoCompanyId: '1234',

  siteTitle: `${BRAND_NAME} | Brand-new tech and home, delivered`,
  siteDescription: `${BRAND_NAME} is an online store operated by ${LEGAL_ENTITY} selling brand-new electronics and home goods. Pay in full or choose an optional pay-over-time plan at checkout.`,

  announcement: 'FREE SHIPPING ON ORDERS OVER $49 \u00B7 30-DAY RETURNS \u00B7 OPTIONAL FINANCING AT CHECKOUT',

  programName: `${BRAND_NAME} Order Updates & Deals`,

  // 1-3 = account/order notifications, 4-5 = promotional. None mention financing, credit, approval or payment plans.
  sampleMessages,
  accountMessages: sampleMessages.slice(0, 3),
  promotionalMessages: sampleMessages.slice(3),

  noSharingSentence:
    'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.',

  mobileSharingSentence:
    'Mobile numbers and SMS opt-in data are never shared with service providers or third parties for marketing purposes.',

  textsNeverLine: `${BRAND_NAME} will never text you asking for your password, payment card number, or other sensitive personal information.`,

  financingNote: `Pay-over-time options may be available at checkout through a third-party financing partner, subject to that partner's approval and terms. ${BRAND_NAME} is not a lender and does not make credit decisions. Financing is optional; you can always pay in full.`,

  disclaimer: `${BRAND_NAME} is an online retail store operated by ${LEGAL_ENTITY} Optional financing at checkout is provided by a third-party partner, subject to approval. Message frequency varies. Msg & data rates may apply. Consent to receive text messages is not a condition of purchase.`,

  copyright: `\u00A9 2026 ${LEGAL_ENTITY} ${BRAND_NAME} is operated by ${LEGAL_ENTITY}`,
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/product', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/product', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/login', label: 'Login' },
  { href: '/signup', label: 'Create Account' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/sms-policy', label: 'SMS Policy' },
];
