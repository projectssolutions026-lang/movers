export type FAQ = { q: string; a: string };
export interface AreaRecord {
  slug: string; name: string; region: 'nairobi' | 'major-town'; intro: string;
  accessTips: string[]; prices: [string, number, number, string][];
  trucks: string[]; nearbySlugs: string[]; monthEndNote: string; faqs: FAQ[];
}
export interface RouteRecord {
  slug: string; fromName: string; toName: string; distanceKm: number; driveTime: string;
  quickAnswer: string; prices: [string, string, number, number][]; notes: string[]; faqs: FAQ[];
}
export interface ServiceRecord { slug: string; title: string; answer: string; bullets: string[]; faqs: FAQ[] }
export interface PropertySizeRecord {
  slug: string; label: string; boxes: string; crew: string; truck: string; duration: string;
  min: number; max: number; inventory: string[];
}
