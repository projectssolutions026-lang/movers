import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ output: 'server', adapter: netlify(), integrations: [sitemap()], site: process.env.SITE_URL || process.env.URL || 'https://example.com' });
