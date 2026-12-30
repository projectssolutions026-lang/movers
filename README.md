# Nairobi Movers Desk — V1 project

A mobile-first Astro 5 project for an independent moving quote and matching desk serving Nairobi and destinations across Kenya.

## Included
- Editorial responsive design system and shared navigation/footer.
- Homepage and service hubs for house, office, long-distance, and packing/storage moves.
- 18 Nairobi estate pages, 7 major-town pages, 10 route pages and 4 property-size pages generated from structured TypeScript datasets.
- Six practical Kenya moving guides, about/contact/quote-process/privacy/terms pages.
- Client-side moving cost estimator and printable/shareable checklist.
- Quote form with Kenyan mobile validation, consent and honeypot; server-side `/api/quote` endpoint.
- Server-side `/api/wa` redirect so the WhatsApp number is not exposed in browser code.
- `llms.txt`, `robots.txt`, canonical metadata and JSON-LD-ready page structure.

## Requirements
- Node.js 20.3+ (recommended LTS)
- npm

## Local development (Windows PowerShell)
1. Install Node.js LTS from https://nodejs.org/ and reopen PowerShell.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and fill in the server-side values.
4. Run `npm run dev` and open the local URL shown in the terminal.
5. Run `npm run build` before deployment.

## Vercel deployment
1. Push this folder to a Git repository.
2. Import the repository in Vercel. Framework preset: Astro; build command: `npm run build`; output: default.
3. Add the environment variables from `.env.example` in Vercel Project Settings → Environment Variables.
4. Set `SITE_URL` to the real production domain and redeploy.

## Required environment variables
- `WHATSAPP_NUMBER`: international digits, e.g. `2547XXXXXXXX`. Only read by `/api/wa` on the server.
- `GOOGLE_SHEETS_WEBHOOK`: deployed Google Apps Script web-app URL.
- `GOOGLE_SHEETS_SECRET`: shared secret checked by your Apps Script endpoint.
- `SITE_URL`: production origin.

The quote endpoint deliberately returns 503 until the webhook and secret are configured. No credentials or WhatsApp number are hardcoded in source.

## Google Sheets webhook
Deploy a Google Apps Script web app that validates the `X-Webhook-Secret` request header and appends the JSON fields to a sheet with the 16 columns described in the developer brief. The webhook must be accessible to Vercel and must not expose the secret in client-side code. Test with dummy data before production.

## Dataset editing
- `src/data/areas.ts`: 18 Nairobi estates and 7 major towns.
- `src/data/routes.ts`: 10 high-intent corridors.
- `src/data/properties.ts`: four property-size guides.
- `src/data/guides.ts`: six editorial guides.

Each dataset record is rendered by a shared route template. Add a record to extend the corresponding page family.

## Before production launch
- Replace `example.com`, `hello@example.com`, and the provisional brand details in `src/config.ts`.
- Verify all price bands, road distances, drive times, truck recommendations and local access notes with actual suppliers and route research. Current KSh values are indicative planning placeholders, not binding quotes.
- Configure real WhatsApp and Google Sheets credentials.
- Confirm legal data-controller identity, retention schedule, privacy contact and partner agreements.
- Add authentic, licensed Kenyan moving photography. AI-generated imagery is intentionally not used. Document every asset in `IMAGES.md`.
- Confirm which suppliers are actually vetted before making that claim in public-facing copy.
- Test all quote flows, mobile layouts, structured data and deployment endpoints.

## Important limitation
The V1 site is built as a lead-generation and matching desk. It does not process payments, make bookings, provide live truck tracking or verify partner availability. The estimator is indicative and does not replace a mover survey or binding quote.

## Deployment and security notes
The current `/api/quote` rate limiter is a lightweight in-memory guard. Serverless instances can restart or scale independently, so it is not a durable global rate limit. Before handling production traffic, replace or supplement it with a persistent shared limiter (for example, a Redis/KV-backed counter) and add monitoring. The endpoint remains protected by server-side validation, a honeypot and the webhook secret, but these do not replace durable abuse controls.
