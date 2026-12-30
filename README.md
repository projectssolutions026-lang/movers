# Nairobi Movers Desk — V1 project

A mobile-first Astro 5 project for an independent moving quote and matching desk serving Nairobi and destinations across Kenya.

## Included
- Editorial responsive design system and shared navigation/footer.
- Homepage and service hubs for house, office, long-distance, and packing/storage moves.
- 18 Nairobi estate pages, 7 major-town pages, 10 route pages and 4 property-size pages generated from structured TypeScript datasets.
- Six practical Kenya moving guides, about/contact/quote-process/privacy/terms pages.
- Client-side moving cost estimator and printable/shareable checklist.
- Quote form that opens WhatsApp with the details filled in. No server, database or environment variables needed for requests.
- Call and WhatsApp buttons; the number is set in `src/config.ts`.
- `llms.txt`, `robots.txt`, canonical metadata and JSON-LD-ready page structure.

## Requirements
- Node.js 22.x
- npm

## Local development (Windows PowerShell)
1. Install Node.js LTS from https://nodejs.org/ and reopen PowerShell.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.
4. Run `npm run build` before deployment.

## Netlify deployment
1. Push this folder to a Git repository.
2. Import the repository in Netlify. Build command: `npm run build`; publish directory: `dist` (set in `netlify.toml`).
3. Set `SITE_URL` to the real production domain and redeploy.

## Settings
`SITE_URL`: the production domain (Netlify's own URL is used if unset).

## Dataset editing
- `src/data/pricing.ts`: Nairobi price bands used by the calculator, estate and property pages.
- `src/data/areas.ts`: 18 Nairobi estates and 7 major towns.
- `src/data/routes.ts`: 10 corridors; also the intercity bands used by town pages and the calculator.
- `src/data/properties.ts`: four property-size guides.
- `src/data/guides.ts`: six editorial guides.

Each dataset record is rendered by a shared route template. Add a record to extend the corresponding page family.

## Before production launch
- Set `SITE_URL` and confirm the brand details in `src/config.ts`.
- Verify all price bands, road distances, drive times, truck recommendations and local access notes with actual suppliers and route research. Current KSh values are indicative planning placeholders, not binding quotes.
- Confirm legal data-controller identity, retention schedule, privacy contact and partner agreements.
- Add authentic, licensed Kenyan moving photography. AI-generated imagery is intentionally not used. Document every asset in `IMAGES.md`.
- Confirm which suppliers are actually vetted before making that claim in public-facing copy.
- Test all quote flows, mobile layouts, and structured data.

## Important limitation
The V1 site is built as a lead-generation and matching desk. It does not process payments, make bookings, provide live truck tracking or verify partner availability. The estimator is indicative and does not replace a mover survey or binding quote.

