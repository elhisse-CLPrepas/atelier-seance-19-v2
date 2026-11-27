export const requiredText = ['id', 'titre', 'description', 'categorie', 'niveau', 'question', 'reponse'];
export function safeLink(value, base) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim(), base);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url : null;
  } catch { return null; }
}
export function validateResources(value, base = 'http://localhost/') {
  if (!Array.isArray(value)) throw new TypeError('La réponse reçue ne contient pas un tableau.');
  const ids = new Set();
  for (const [i, item] of value.entries()) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new TypeError(`Entrée ${i + 1} : objet attendu.`);
    const field = requiredText.find(k => typeof item[k] !== 'string' || !item[k].trim());
    if (field) throw new TypeError(`Entrée ${i + 1} : champ ${field} absent ou invalide.`);
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(item.id) || ids.has(item.id)) throw new TypeError(`Entrée ${i + 1} : identifiant invalide ou dupliqué.`);
    ids.add(item.id);
    if (typeof item.lien !== 'string' || (item.lien.trim() !== '' && !safeLink(item.lien, base))) throw new TypeError(`Entrée ${i + 1} : lien ou protocole refusé.`);
  }
  return value;
}
