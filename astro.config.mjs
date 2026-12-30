import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ integrations: [sitemap()], site: process.env.SITE_URL || process.env.URL || 'https://example.com' });
