import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function resolveSite(config, env = {}) {
  let publicUrl = env.SITE_URL ?? config.publicUrl;
  if (publicUrl) {
    const u = new URL(publicUrl);
    if (u.protocol !== 'https:' || u.search || u.hash || u.username || u.password) throw Error('SITE_URL doit être une URL HTTPS sans secret, paramètres ou fragment.');
    publicUrl = u.href.endsWith('/') ? u.href : u.href + '/';
  }
  const indexable = Boolean(publicUrl) && (env.SITE_INDEXABLE === undefined ? config.indexable : env.SITE_INDEXABLE === 'true');
  return { ...config, publicUrl, indexable };
}
export function seoHead(site) {
  const e = escapeHtml;
  const url = site.publicUrl;
  const image = url ? new URL('assets/images/cover-s20-m5.png', url).href : './assets/images/cover-s20-m5.png';
  const structured = {
    '@context': 'https://schema.org', '@type': 'LearningResource', name: site.title,
    description: site.description, inLanguage: 'fr', timeRequired: 'PT110M',
    teaches: ['JSON', 'HTTP', 'DOM', 'PWA', 'Cache'],
    author: { '@type': 'Person', name: site.author }, ...(url ? { url } : {})
  };
  return `<title>${e(site.title)}</title>
<meta name="description" content="${e(site.description)}">
<meta name="author" content="${e(site.author)}">
<meta name="robots" content="${site.indexable ? 'index,follow' : 'noindex,follow'}">
${url ? `<link rel="canonical" href="${e(url)}"><meta property="og:url" content="${e(url)}">` : ''}
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${e(site.title)}"><meta property="og:description" content="${e(site.description)}">
<meta property="og:image" content="${e(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Du mini-site à la PWA, parcours LN-IA Module 05">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(site.title)}"><meta name="twitter:description" content="${e(site.description)}"><meta name="twitter:image" content="${e(image)}">
<script type="application/ld+json">${JSON.stringify(structured).replace(/</g, '\\u003c')}</script>`;
}
export async function listFiles(dir, prefix = '') {
  const files = [];
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const relative = path.posix.join(prefix, item.name);
    if (item.isDirectory()) files.push(...await listFiles(path.join(dir, item.name), relative));
    else files.push(relative);
  }
  return files.sort();
}
export async function finalizeBuild(site) {
  const dist = path.join(root, 'dist');
  const files = await listFiles(dist);
  const precache = files.filter(p => p === 'index.html' || p === 'offline.html' || p === 'manifest.webmanifest' || p === 'data/data.json' || p.startsWith('assets/'));
  const hash = createHash('sha256');
  for (const file of precache) hash.update(file).update(await fs.readFile(path.join(dist, file)));
  const revision = hash.digest('hex').slice(0, 16);
  const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
  const worker = (await fs.readFile(path.join(root, 'src/service-worker.js'), 'utf8'))
    .replace('__REVISION__', JSON.stringify(revision)).replace('__PRECACHE__', JSON.stringify(['./', ...precache.map(p => './' + p)]));
  await fs.writeFile(path.join(dist, 'service-worker.js'), worker);
  await fs.writeFile(path.join(dist, 'version.json'), JSON.stringify({ version: pkg.version, revision }, null, 2) + '\n');
  await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\n${site.indexable ? 'Allow: /' : 'Disallow: /'}\n${site.indexable ? 'Sitemap: ' + new URL('sitemap.xml', site.publicUrl).href + '\n' : ''}`);
  if (site.publicUrl && site.indexable) await fs.writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeHtml(site.publicUrl)}</loc></url></urlset>\n`);
  console.log(`PWA ${pkg.version} · révision ${revision} · ${precache.length} fichiers précachés · SEO ${site.indexable ? site.publicUrl : 'non indexable (adresse à configurer)'}`);
}
