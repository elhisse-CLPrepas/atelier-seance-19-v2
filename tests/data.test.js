import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { validateResources, safeLink } from '../src/data.js';
import { resolveSite, seoHead } from '../tools/build-support.mjs';
const seed = JSON.parse(await fs.readFile(new URL('../public/data/data.json', import.meta.url)));
test('contrat : données normales et tableau vide', () => {
  assert.equal(validateResources(seed).length, 3);
  assert.deepEqual(validateResources([]), []);
});
test('contrat : refuse structure, types et identifiants dupliqués', () => {
  for (const value of [null, {}, [null], [[]], [{ ...seed[0], titre: 42 }], [seed[0], seed[0]]]) assert.throws(() => validateResources(value));
});
test('liens : refuse scripts, données, identifiants privés et faux types', () => {
  for (const lien of ['javascript:alert(1)', 'data:text/html,x', 'file:///C:/x', 'https://user:password@example.test/', 42]) assert.throws(() => validateResources([{ ...seed[0], lien }]));
  assert.equal(safeLink('fiche.html', 'https://example.test/app/').href, 'https://example.test/app/fiche.html');
  assert.equal(validateResources([{ ...seed[0], lien: '   ' }]).length, 1);
});
test('SEO : adresse cPanel exacte, variante privée et absence de faux domaine', () => {
  const base = { title: 'S19', description: 'JSON', author: 'LN-IA', publicUrl: '', indexable: true };
  const privateSite = resolveSite(base);
  assert.equal(privateSite.indexable, false);
  assert(!seoHead(privateSite).includes('rel="canonical"'));
  const publicSite = resolveSite(base, { SITE_URL: 'https://clprepas.com/atelier-seance-19-V2', SITE_INDEXABLE: 'true' });
  assert.equal(publicSite.publicUrl, 'https://clprepas.com/atelier-seance-19-V2/');
  assert(seoHead(publicSite).includes('rel="canonical"'));
  assert.equal(resolveSite(publicSite, { SITE_INDEXABLE: 'false' }).indexable, false);
  for (const SITE_URL of ['http://example.test', 'https://user:secret@example.test/', 'https://example.test/?token=x']) assert.throws(() => resolveSite(base, { SITE_URL }));
});
test('SEO : échappe les métadonnées et les caractères de fermeture de script', () => {
  const html = seoHead({ title: '"<titre>', description: '</script>', author: 'LN-IA', publicUrl: '', indexable: false });
  assert(html.includes('&quot;&lt;titre&gt;'));
  assert(html.includes('\\u003c/script>'));
});
