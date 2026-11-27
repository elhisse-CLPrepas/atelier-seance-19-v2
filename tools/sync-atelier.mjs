import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { root } from './build-support.mjs';

const parent = path.dirname(root);
const legacy = path.join(root, 'PACK-SEANCE-19-MODULE-05/demonstrateur-mini-site-v2');
const copies = [
  [path.join(legacy, 'logo-LN-IA.png'), 'assets/logo-LN-IA.png'],
  [path.join(legacy, 'assets/images/cover-s20-m5.png'), 'assets/images/cover-s20-m5.png'],
  [path.join(legacy, 'assets/icons/icon-192.png'), 'assets/icons/icon-192.png'],
  [path.join(legacy, 'assets/icons/icon-512.png'), 'assets/icons/icon-512.png'],
  [path.join(legacy, 'data/data.json'), 'data/data.json'],
  ...['INSTRUCTIONS-PARTICIPANTS-S19.md', 'PROMPT-MAITRE-PRODUCTION-S19.md', 'AGENT.md'].map(name => [path.join(parent, name), 'supports/' + name]),
  [path.join(parent, 'docs/guides/Guide-concepts-web-Atelier-S19-LN-IA-actualise.pdf'), 'supports/guide-concepts-S19.pdf'],
  [path.join(parent, 'docs/guides/Guide-concepts-web-Atelier-S19-LN-IA-avec-couverture.docx'), 'supports/guide-concepts-S19.docx'],
  [path.join(parent, 'docs/guides/Guide-concepts-web-Atelier-S19-LN-IA.docx'), 'supports/guide-concepts-original-S19.docx'],
  [path.join(parent, '05-EXEMPLES-CODE/mini-site-seance-19-V2/preuve-19-json-pwa.md'), 'supports/preuve-S19-reference.md']
];
const report = [];
for (const [source, target] of copies) {
  const dest = path.join(root, 'public', target);
  let bytes;
  try { bytes = await fs.readFile(source); }
  catch (error) {
    if (error.code !== 'ENOENT') throw error;
    // Un clone distant contient déjà les copies publiques nécessaires au build.
    bytes = await fs.readFile(dest);
    report.push({ path: target, source: 'copie conservée dans ce dépôt', sha256: createHash('sha256').update(bytes).digest('hex') });
    continue;
  }
  await fs.mkdir(path.dirname(dest), { recursive: true });
  const sourceSha256=createHash('sha256').update(bytes).digest('hex');
  if(target.endsWith('.md')){
    let text=bytes.toString('utf8').replaceAll('public/supports/prompts-S19.md','https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/supports/prompts-S19.md');
    if(target==='supports/preuve-S19-reference.md'){
      const lab='https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/laboratoire-json/';
      for(const file of ['index.html','README.md','data/projets.json','js/app.js','preparation-pwa.html'])text=text.replaceAll(']('+file+')',']('+lab+file+')');
      text=text.replaceAll('../../docs/guides/Guide-concepts-web-Atelier-S19-LN-IA-actualise.pdf','guide-concepts-S19.pdf')
        .replaceAll('../../docs/guides/Guide-concepts-web-Atelier-S19-LN-IA-avec-couverture.docx','guide-concepts-S19.docx')
        .replaceAll('../../docs/guides/Guide-concepts-web-Atelier-S19-LN-IA.docx','guide-concepts-original-S19.docx');
    }
    bytes=Buffer.from(text);
  }
  await fs.writeFile(dest, bytes);
  report.push({ path: target, source: path.relative(parent, source).split(path.sep).join('/'), sourceSha256, sha256: createHash('sha256').update(bytes).digest('hex') });
}
await fs.writeFile(path.join(root, 'public/supports/SOURCES.json'), JSON.stringify(report, null, 2) + '\n');
const seed = JSON.parse(await fs.readFile(path.join(root, 'public/data/data.json'), 'utf8'));
const fixtures = {
  'test-empty.json': [], 'test-object.json': { message: 'La racine devrait être un tableau.' },
  'test-schema.json': [{ ...seed[0], titre: 42 }], 'test-link.json': [{ ...seed[0], lien: 'javascript:alert(1)' }]
};
for (const [file, data] of Object.entries(fixtures)) await fs.writeFile(path.join(root, 'public/data', file), JSON.stringify(data, null, 2) + '\n');
await fs.writeFile(path.join(root, 'public/data/test-invalid.txt'), '{ "titre": "JSON volontairement incomplet"\n');
console.log('Ressources de l’atelier et données de simulation synchronisées ; originaux conservés.');
