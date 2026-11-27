import 'bootstrap/dist/css/bootstrap.min.css';
import Collapse from 'bootstrap/js/dist/collapse';
import './styles.css';
import { validateResources, safeLink } from './data.js';
import { version } from '../package.json';

const $ = id => document.getElementById(id);
const scenarios = { success: 'data/data.json', empty: 'data/test-empty.json', '404': 'data/test-absent.json', syntax: 'data/test-invalid.txt', object: 'data/test-object.json', schema: 'data/test-schema.json', link: 'data/test-link.json' };
let resources = [], generation = 0, controller;
function text(tag, value, className = '') { const el = document.createElement(tag); el.textContent = value; el.className = className; return el; }
function status(message, state) { $('status').textContent = message; $('status').dataset.state = state; $('status').setAttribute('role', state === 'error' ? 'alert' : 'status'); }
function createCard(item) {
  const col = document.createElement('div'); col.className = 'col';
  const article = document.createElement('article'); article.className = 'resource-card card h-100';
  article.append(text('span', `${item.categorie} · ${item.niveau}`, 'resource-tag'), text('h3', item.titre), text('p', item.description));
  const url = safeLink(item.lien, document.baseURI);
  if (url) { const a = text('a', 'Consulter la ressource'); a.href = url.href; if (url.origin !== location.origin) a.rel = 'noopener noreferrer'; article.append(a); }
  col.append(article); return col;
}
function createFlashcard(item) {
  const col = document.createElement('div'); col.className = 'col';
  const article = document.createElement('article'); article.className = 'flashcard h-100';
  const button = text('button', 'Afficher la réponse', 'btn btn-outline-primary mt-auto'); button.type = 'button';
  const answer = text('p', item.reponse, 'flashcard-answer'); answer.id = `answer-${item.id}`; answer.hidden = true;
  button.setAttribute('aria-controls', answer.id); button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => { const expanded = button.getAttribute('aria-expanded') === 'true'; button.setAttribute('aria-expanded', String(!expanded)); answer.hidden = expanded; button.textContent = expanded ? 'Afficher la réponse' : 'Masquer la réponse'; });
  article.append(text('span', item.categorie, 'resource-tag'), text('h3', item.question), answer, button); col.append(article); return col;
}
function render() {
  const category = $('category').value;
  const visible = resources.filter(item => !category || item.categorie === category);
  $('cards').replaceChildren(...visible.map(createCard)); $('flashcards').replaceChildren(...visible.map(createFlashcard));
  status(visible.length ? `${visible.length} ressource(s) et ${visible.length} flashcard(s) affichée(s).` : 'Aucune ressource à afficher.', visible.length ? 'success' : 'empty');
}
async function loadResources() {
  const current = ++generation; controller?.abort(); controller = new AbortController();
  $('reload-button').disabled = true; $('cards').setAttribute('aria-busy', 'true');
  resources = []; $('cards').replaceChildren(); $('flashcards').replaceChildren(); $('category').replaceChildren(new Option('Toutes les catégories', ''));
  status('Chargement des données…', 'loading'); $('json-preview').textContent = 'Requête en cours…';
  try {
    const response = await fetch(new URL(scenarios[$('scenario').value], document.baseURI), { cache: 'no-cache', signal: controller.signal });
    if (!response.ok) throw Error(`Erreur HTTP ${response.status} : ressource indisponible.`);
    const value = await response.json();
    const validated = validateResources(value, document.baseURI);
    if (current !== generation) return;
    resources = validated; $('json-preview').textContent = JSON.stringify(value, null, 2);
    for (const category of new Set(resources.map(item => item.categorie))) $('category').append(new Option(category, category));
    render();
  } catch (error) {
    if (current !== generation || error.name === 'AbortError') return;
    const message = error instanceof SyntaxError ? 'JSON invalide : la réponse ne peut pas être convertie.' : error.message;
    status(message + ' Corrigez la cause ou choisissez Succès, puis réessayez.', 'error'); $('json-preview').textContent = message;
  } finally {
    if (current === generation) { $('reload-button').disabled = false; $('cards').setAttribute('aria-busy', 'false'); }
  }
}
$('reload-button').addEventListener('click', loadResources);
$('scenario').addEventListener('change', loadResources);
$('category').addEventListener('change', render);
$('version-label').textContent = 'Version ' + version;
const updateNetwork = () => { $('network-state').textContent = navigator.onLine ? 'Navigateur en ligne' : 'Navigateur hors connexion'; };
window.addEventListener('online', updateNetwork); window.addEventListener('offline', updateNetwork); updateNetwork();

let deferredInstall, registration, acceptUpdate = false;
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredInstall = event; $('install-button').hidden = false; });
$('install-button').addEventListener('click', async () => { if (!deferredInstall) return; await deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; $('install-button').hidden = true; });
window.addEventListener('appinstalled', () => { $('install-button').hidden = true; $('pwa-status').textContent = 'Application installée sur cet appareil.'; });
async function showCache() {
  if (!('caches' in window)) return;
  const prefix = 'lnia-s19:' + encodeURIComponent(new URL('./', document.baseURI).pathname) + ':';
  const names = (await caches.keys()).filter(name => name.startsWith(prefix));
  const entries = await Promise.all(names.map(async name => (await (await caches.open(name)).keys()).length));
  $('cache-status').textContent = names.length ? `${names.length} cache(s) de cette application · ${entries.reduce((a,b) => a+b,0)} ressource(s) stockée(s). Vérifiez le hors connexion par un essai réel.` : 'Pas encore de cache observé pour cette application.';
}
$('refresh-pwa').addEventListener('click', () => showCache().catch(() => { $('cache-status').textContent = 'Le stockage du cache est indisponible dans ce navigateur.'; }));
$('update-button').addEventListener('click', () => { if (registration?.waiting) { acceptUpdate = true; registration.waiting.postMessage({ type: 'SKIP_WAITING' }); } });
if (import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (acceptUpdate) location.reload(); });
  window.addEventListener('load', async () => {
    try {
      registration = await navigator.serviceWorker.register(new URL('./service-worker.js', document.baseURI), { updateViaCache: 'none' });
      $('pwa-status').textContent = 'Service worker enregistré. Le cache se prépare au premier chargement.';
      const showUpdate = () => { if (registration.waiting && navigator.serviceWorker.controller) $('update-panel').hidden = false; };
      showUpdate();
      registration.addEventListener('updatefound', () => { const worker = registration.installing; worker?.addEventListener('statechange', () => { if (worker.state === 'installed') showUpdate(); }); });
      await navigator.serviceWorker.ready;
      $('pwa-status').textContent = 'Mode application prêt sur ce périmètre. Testez le rechargement hors connexion.';
      await showCache();
    } catch { $('pwa-status').textContent = 'Le mode application n’a pas pu être préparé. Vérifiez HTTPS, le service worker et le stockage du navigateur.'; }
  });
} else $('pwa-status').textContent = import.meta.env.DEV ? 'Développement Vite : aucun service worker enregistré. Construisez puis ouvrez l’aperçu pour tester la PWA.' : 'Le mode application nécessite HTTPS ou une adresse locale reconnue comme sécurisée.';
// Le menu utilise le composant Bootstrap, sans CDN.
document.querySelectorAll('#navigation a').forEach(a => a.addEventListener('click', () => { const node = $('navigation'); if (node.classList.contains('show')) Collapse.getOrCreateInstance(node).hide(); }));
loadResources();
