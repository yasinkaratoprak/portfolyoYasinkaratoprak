// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yasinkaratoprak.com',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: {
    // The CSP in public/_headers only allows same-origin styles and scripts,
    // so nothing may be inlined into the HTML.
    inlineStylesheets: 'never',
    format: 'directory',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
