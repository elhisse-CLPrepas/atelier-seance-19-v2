import { defineConfig, loadEnv } from 'vite';
import { readFileSync } from 'node:fs';
import { finalizeBuild, seoHead, resolveSite } from './tools/build-support.mjs';

const config = JSON.parse(readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'));
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  const site = resolveSite(config, env);
  return {
    appType: 'mpa',
    base: env.VITE_BASE_PATH || './',
    server: { host: '127.0.0.1', port: 5174, strictPort: true },
    preview: { host: '127.0.0.1', port: 4174, strictPort: true },
    build: { outDir: 'dist', emptyOutDir: true, sourcemap: false },
    plugins: [{
      name: 'lnia-s19-seo-pwa',
      transformIndexHtml: { order: 'pre', handler: html => html.replace('<!-- SEO_HEAD -->', seoHead(site)) },
      async closeBundle() { await finalizeBuild(site); }
    }]
  };
});
