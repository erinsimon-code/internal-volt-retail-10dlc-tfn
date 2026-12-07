// Volt design tokens. Values live in app/globals.css (:root); these reference them.
export const BLACK = 'var(--volt-black)';
export const INK = 'var(--volt-ink)';
export const CHARCOAL = 'var(--volt-charcoal)';
export const YELLOW = 'var(--volt-yellow)';
export const YELLOW_DARK = 'var(--volt-yellow-dark)';
export const GRAY = 'var(--volt-gray)';
export const LIGHT_GRAY = 'var(--volt-light-gray)';
export const OFF_WHITE = 'var(--volt-off-white)';
export const WHITE = 'var(--volt-white)';

export const inputStyle = {
  background: WHITE,
  border: `1px solid ${LIGHT_GRAY}`,
  color: INK,
  width: '100%',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '14px',
} as const;

export const labelStyle = {
  color: GRAY,
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
};
