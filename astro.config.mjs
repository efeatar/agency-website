import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL (for example https://your-domain.hu) once the domain is confirmed.
// Until then the site publishes no canonical URLs and asks search engines not to index it.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: {
    plugins: [tailwindcss()],
    // Keep scripts in files so the Content-Security-Policy can forbid inline code.
    build: { assetsInlineLimit: 0 },
  },
});
