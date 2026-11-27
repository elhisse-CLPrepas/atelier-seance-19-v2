import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs/promises';
const source = (await fs.readFile(new URL('../src/service-worker.js', import.meta.url), 'utf8')).replace('__REVISION__', '"new"').replace('__PRECACHE__', '["./", "./index.html", "./data/data.json"]');
function setup() {
  const handlers = {}, stores = new Map(), deleted = [], added = [];
  const prefix = 'lnia-s19:' + encodeURIComponent('/app/') + ':';
  for (const name of [prefix + 'old', prefix + 'new', 'lnia-s19:' + encodeURIComponent('/other/') + ':old', 'other-application']) stores.set(name, new Map());
  const cache = name => ({
    async addAll(requests) { added.push(...requests.map(r => r.url)); },
    async match(request) { return stores.get(name).get(typeof request === 'string' ? request : request.url)?.clone(); },
    async put(request, response) { if (state.writeFails) throw Error('Quota'); stores.get(name).set(request.url, response); }
  });
  const state = { offline: false, writeFails: false, claims: 0, skip: 0 };
  const context = vm.createContext({
    URL, Request, Response,
    self: { registration: { scope: 'https://example.test/app/' }, addEventListener: (key, f) => handlers[key] = f, clients: { claim: async () => state.claims++ }, skipWaiting: () => state.skip++ },
    caches: { keys: async () => [...stores.keys()], delete: async name => { deleted.push(name); return stores.delete(name); }, open: async name => { if (!stores.has(name)) stores.set(name, new Map()); return cache(name); } },
    fetch: async () => { if (state.offline) throw Error('Hors connexion'); return new Response('réseau', { status: 200 }); }
  });
  vm.runInContext(source, context);
  return { handlers, stores, state, prefix, deleted, added };
}
test('installation : précache uniquement les URL du bon sous-dossier', async () => {
  const s = setup(); let pending;
  s.handlers.install({ waitUntil: p => pending = p }); await pending;
  assert.deepEqual(s.added, ['https://example.test/app/', 'https://example.test/app/index.html', 'https://example.test/app/data/data.json']);
  assert.equal(s.state.skip, 0);
});
test('activation : préserve les caches des autres applications et périmètres', async () => {
  const s = setup(); let pending;
  s.handlers.activate({ waitUntil: p => pending = p }); await pending;
  assert.deepEqual(s.deleted, [s.prefix + 'old']); assert.equal(s.state.claims, 1);
  s.handlers.message({ data: { type: 'SKIP_WAITING' } }); assert.equal(s.state.skip, 1);
});
test('réseau : une erreur de stockage ne masque pas une réponse valide', async () => {
  const s = setup(); s.state.writeFails = true; let result; const writes = [];
  s.handlers.fetch({ request: new Request('https://example.test/app/data/data.json'), respondWith: p => result = p, waitUntil: p => writes.push(p) });
  const response = await result; assert.equal(await response.text(), 'réseau'); await Promise.all(writes);
});
test('hors connexion : reprend le JSON stocké et ignore les origines étrangères', async () => {
  const s = setup(); s.state.offline = true;
  s.stores.get(s.prefix + 'new').set('https://example.test/app/data/data.json', new Response('[]'));
  let result;
  s.handlers.fetch({ request: new Request('https://example.test/app/data/data.json'), respondWith: p => result = p, waitUntil() {} });
  assert.equal(await (await result).text(), '[]');
  for (const url of ['https://elsewhere.test/app/data/data.json', 'https://example.test/other/data.json', 'https://example.test/app/api.php', 'https://example.test/app/data/test-empty.json']) {
    let intercepted = false;
    s.handlers.fetch({ request: new Request(url), respondWith: () => intercepted = true }); assert.equal(intercepted, false);
  }
});
