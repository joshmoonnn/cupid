import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './seo-plugin.js';

// The site's public address, used for the sitemap and canonical links.
// Netlify sets URL automatically (your custom domain once one is added).
// Set SITE_URL to override, for example SITE_URL=https://cupiddoggiespa.com npm run build
const siteUrl = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '');

export default defineConfig({
  plugins: [react(), seoPlugin(siteUrl)],
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
