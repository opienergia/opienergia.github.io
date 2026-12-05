// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Indirizzo provvisorio su GitHub Pages. Al passaggio a opienergia.it (fase 8) diventa 'https://opienergia.it'.
export default defineConfig({
  site: 'https://opienergia.github.io',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
