export const site = {
  phoneIntl: '254706855633', // used in links only, never shown as text
  brand: 'Nairobi Movers Desk',
  tagline: 'A clearer way to plan your move.',
  disclosure: 'Nairobi Movers Desk is an independent moving quote and matching desk. We connect customers with local moving companies. Final surveys, binding pricing, moving execution and goods-in-transit insurance are handled directly by the supplying mover. No online payments are collected.'
};
export const formatKes = (n:number) => `KSh ${n.toLocaleString('en-KE')}`;
export const waLink = (text = 'Hello, I would like help planning a move.') => `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(text)}`;
