import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * SEO + static-hosting helpers:
 *  - strips the Google verification tag if no code is configured
 *  - writes sitemap.xml and robots.txt for the configured site URL
 *  - copies index.html → 404.html so GitHub Pages serves the SPA on unknown routes
 */
function seo(env) {
  const site = (env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '');
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      let out = html;
      if (!env.VITE_GOOGLE_SITE_VERIFICATION) out = out.replace(/\s*<meta name="google-site-verification"[^>]*>/, '');
      if (!env.VITE_GITHUB_URL) out = out.replace(/,\s*"%VITE_GITHUB_URL%"/, '');
      return out;
    },
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(dist)) return;
      const today = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
      );
      fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
      const index = path.join(dist, 'index.html');
      if (fs.existsSync(index)) {
        // 404 page must not be indexed as a duplicate of the home page
        const html = fs.readFileSync(index, 'utf8').replace('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />', '<meta name="robots" content="noindex" />');
        fs.writeFileSync(path.join(dist, '404.html'), html);
      }
      fs.writeFileSync(path.join(dist, '.nojekyll'), '');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, 'VITE_');
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), seo(env)],
    server: {
      port: 5173,
      proxy: { '/api': { target: 'http://localhost:5050', changeOrigin: true } },
    },
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: { react: ['react', 'react-dom', 'react-router-dom'], motion: ['framer-motion'] },
        },
      },
    },
  };
});
