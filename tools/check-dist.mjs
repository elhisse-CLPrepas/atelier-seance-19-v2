import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { root, resolveSite } from './build-support.mjs';
const dist = path.join(root, 'dist');
const html = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
assert(!html.includes('/src/main.js')); assert(!html.includes('<!-- SEO_HEAD -->'));
for (const [, raw] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (/^(https?:|mailto:|tel:|#|data:)/.test(raw)) continue;
  const relative = raw.replace(/^\.\//, '').split('#')[0];
  assert((await fs.stat(path.join(dist, relative))).size > 0, raw);
}
const manifest = JSON.parse(await fs.readFile(path.join(dist, 'manifest.webmanifest')));
assert.equal(manifest.scope, './'); assert.equal(manifest.start_url, './');
for (const icon of manifest.icons) assert((await fs.stat(path.join(dist, icon.src))).size > 0);
const worker = await fs.readFile(path.join(dist, 'service-worker.js'), 'utf8');
assert(!worker.includes('__PRECACHE__')); assert(!worker.includes('__REVISION__'));
const site = resolveSite(JSON.parse(await fs.readFile(path.join(root, 'site.config.json'))), process.env);
if (site.publicUrl) assert(html.includes(`href="${site.publicUrl}"`));
if (site.indexable) { assert((await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8')).includes(site.publicUrl)); }
assert((await fs.stat(path.join(dist, '.htaccess'))).size > 0);
console.log('Distribution contrôlée : liens locaux, manifeste, SEO, service worker et configuration cPanel.');
