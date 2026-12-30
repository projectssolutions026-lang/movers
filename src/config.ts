export const site = {
  phoneDisplay: '0706 855 633',
  phoneIntl: '254706855633',
  brand: 'Nairobi Movers Desk',
  domain: 'https://example.com',
  email: 'hello@example.com',
  tagline: 'A clearer way to plan your move.',
  advisor: 'The Nairobi Movers Desk team',
  currency: 'KSh',
  peakStartDay: 25,
  peakEndDay: 3,
  peakLeadDays: '5–7 days',
  disclosure: 'Nairobi Movers Desk is an independent moving quote and matching desk. We connect customers with vetted local moving companies. Final surveys, binding pricing, moving execution and goods-in-transit insurance are handled directly by the supplying mover. No online payments are collected.',
  indicativeRates: { bedsitter: [12000, 20000], oneBr: [16000, 28000], twoBr: [24000, 42000], threeBr: [38000, 65000], fourBr: [55000, 95000] }
};
export const formatKes = (n:number) => `KSh ${n.toLocaleString('en-KE')}`;
