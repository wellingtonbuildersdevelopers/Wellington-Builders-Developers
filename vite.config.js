import { defineConfig } from 'vite';

// The site is a single React app (index.html -> src/main.jsx) that renders each
// page from src/content/*.html based on the URL. Page URLs such as /about.html
// are rewritten to index.html via public/_redirects, so only one entry is needed.
export default defineConfig({
  publicDir: 'public'
});
