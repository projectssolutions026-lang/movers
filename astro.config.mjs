import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ output: 'server', adapter: vercel(), integrations: [sitemap()], site: process.env.SITE_URL || 'https://example.com' });
