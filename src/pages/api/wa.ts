import {site} from '../../config';
export const prerender=false;
export async function GET({url,redirect}:any){const message=url.searchParams.get('text')||'Hello, I would like help planning a move.';return redirect(`https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(message)}`,302);}
