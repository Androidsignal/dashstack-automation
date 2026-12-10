import { defineConfig } from 'astro/config';

// Live address (used for hreflang and canonical links).
export default defineConfig({
  site: 'https://automation.dashstack.tech',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
