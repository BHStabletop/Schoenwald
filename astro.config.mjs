// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from './integrations/sitemap.mjs';

// https://astro.build/config
export default defineConfig({
  // Public base URL for canonical, hreflang, Open Graph and sitemap. Change when the custom domain goes live.
  site: 'https://schoenwald.pages.dev',
  integrations: [sitemap()],
  i18n: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
