const DATA_URL = './data/data.json';
const cardsContainer = document.querySelector('#cards');
const flashcardsContainer = document.querySelector('#flashcards');
const statusBox = document.querySelector('#status');
const reloadButton = document.querySelector('#reload-button');

const REQUIRED_TEXT_FIELDS = [
  'id',
  'titre',
  'description',
  'categorie',
  'niveau',
  'question',
  'reponse'
];

function setStatus(message, type = 'info') {
  statusBox.textContent = message;
  statusBox.classList.toggle('error', type === 'error');
  statusBox.setAttribute('role', type === 'error' ? 'alert' : 'status');
}

function isNonEmptyText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function getSafeLink(value) {
  if (typeof value !== 'string') return null;
  const normalizedValue = value.trim();
  if (normalizedValue === '') return null;

  try {
    const url = new URL(normalizedValue, window.location.href);
    return ['http:', 'https:'].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

function validateResources(value) {
  if (!Array.isArray(value)) {
    throw new TypeError('Le fichier reçu ne contient pas un tableau.');
  }

  const identifiers = new Set();

  value.forEach((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new TypeError(`L’entrée ${index + 1} n’est pas un objet valide.`);
    }

    const invalidField = REQUIRED_TEXT_FIELDS.find((field) => !isNonEmptyText(item[field]));
    if (invalidField) {
      throw new TypeError(`L’entrée ${index + 1} contient un champ ${invalidField} manquant ou invalide.`);
    }

    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(item.id)) {
      throw new TypeError(`L’identifiant de l’entrée ${index + 1} contient des caractères non autorisés.`);
    }

    if (identifiers.has(item.id)) {
      throw new TypeError(`L’identifiant ${item.id} est utilisé plusieurs fois.`);
    }
    identifiers.add(item.id);

    if (typeof item.lien !== 'string' || (item.lien !== '' && !getSafeLink(item.lien))) {
      throw new TypeError(`Le lien de l’entrée ${index + 1} est invalide ou utilise un protocole interdit.`);
    }
  });

  return value;
}

function createCard(item) {
  const article = document.createElement('article');
  article.className = 'card';

  const title = document.createElement('h3');
  title.textContent = item.titre;

  const description = document.createElement('p');
  description.textContent = item.description;

  const category = document.createElement('span');
  category.className = 'tag';
  category.textContent = `${item.categorie} · ${item.niveau}`;

  article.append(title, description, category);

  if (item.lien) {
    const link = document.createElement('a');
    link.href = getSafeLink(item.lien).href;
    link.textContent = 'Consulter la ressource';
    article.append(link);
  }

  return article;
}

function createFlashcard(item, index) {
  const article = document.createElement('article');
  article.className = 'flashcard';

  const label = document.createElement('p');
  label.className = 'flashcard-label';
  label.textContent = `Question ${index + 1} · ${item.niveau}`;

  const question = document.createElement('h3');
  question.textContent = item.question;

  const answerId = `reponse-${item.id.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
  const answer = document.createElement('div');
  answer.id = answerId;
  answer.className = 'flashcard-answer';
  answer.setAttribute('aria-hidden', 'true');

  const answerInner = document.createElement('div');
  answerInner.className = 'flashcard-answer-inner';

  const answerText = document.createElement('p');
  answerText.textContent = item.reponse;
  answerInner.append(answerText);
  answer.append(answerInner);

  const toggle = document.createElement('button');
  toggle.className = 'flashcard-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', answerId);
  toggle.textContent = 'Afficher la réponse';

  toggle.addEventListener('click', () => {
    const isRevealed = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isRevealed));
    toggle.textContent = isRevealed ? 'Afficher la réponse' : 'Masquer la réponse';
    answer.setAttribute('aria-hidden', String(isRevealed));
    article.classList.toggle('is-revealed', !isRevealed);
  });

  article.append(label, question, answer, toggle);
  return article;
}

async function loadResources() {
  reloadButton.disabled = true;
  cardsContainer.replaceChildren();
  flashcardsContainer.replaceChildren();
  setStatus('Chargement des données…');

  try {
    const response = await fetch(DATA_URL, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`Réponse HTTP ${response.status}`);
    }

    const resources = validateResources(await response.json());

    if (resources.length === 0) {
      setStatus('Aucune ressource n’est encore disponible.');
      return;
    }

    const cardsFragment = document.createDocumentFragment();
    const flashcardsFragment = document.createDocumentFragment();
    resources.forEach((resource, index) => {
      cardsFragment.append(createCard(resource));
      flashcardsFragment.append(createFlashcard(resource, index));
    });
    cardsContainer.append(cardsFragment);
    flashcardsContainer.append(flashcardsFragment);
    setStatus(`${resources.length} ressource(s) et ${resources.length} flashcard(s) chargée(s) avec succès.`);
  } catch (error) {
    console.error('Chargement impossible :', error);
    setStatus('Le chargement a échoué. Vérifiez le serveur local, le chemin et le fichier JSON puis réessayez.', 'error');
  } finally {
    reloadButton.disabled = false;
  }
}

reloadButton.addEventListener('click', loadResources);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./service-worker.js');
    } catch (error) {
      console.warn('Service worker non enregistré :', error);
    }
  });
}

loadResources();
