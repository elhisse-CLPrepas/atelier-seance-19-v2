import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { root, listFiles } from './build-support.mjs';
const dist = path.join(root, 'dist');
const build = JSON.parse(await fs.readFile(path.join(dist, 'version.json')));
const files = [];
for (const name of await listFiles(dist)) files.push({ path: name, sha256: createHash('sha256').update(await fs.readFile(path.join(dist, name))).digest('hex') });
const revisionDistribution=createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0,16);
const target = path.join(root, 'releases', `s19-v${build.version}-${revisionDistribution}`);
await fs.mkdir(path.dirname(target), { recursive: true });
await fs.mkdir(target); // Une livraison déjà conservée n'est jamais écrasée.
await fs.cp(dist, path.join(target, 'dist'), { recursive: true });
let commit = null, dirty = true;
try { commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(); dirty = Boolean(execFileSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' }).trim()); } catch {}
await fs.writeFile(path.join(target, 'LIVRAISON.json'), JSON.stringify({ ...build, revisionDistribution, commit, modificationsNonCommitees: dirty, files }, null, 2) + '\n');
console.log('Livraison locale conservée : ' + target);
console.log(dirty ? 'Attention : cette copie contient des modifications non commitées ; le SHA Git seul ne la reproduit pas.' : 'Arbre Git propre : le commit et le fichier de verrouillage permettent de reprendre la source.');
