# Guide du formateur — Séance 19

## Fiche d’identité

- Titre : Approfondir — JSON, API, PHP, déploiement et PWA
- Type : séance d’approfondissement avec démonstrations
- Durée : 120 minutes
- Pré-requis : mini-site V1 fonctionnel issu de la Séance 18
- Livrable : `05-web/preuve-19-approfondissement.md`

## Objectifs

Le candidat doit pouvoir :

- lire un objet et un tableau JSON
- distinguer données, structure HTML et affichage CSS
- charger un fichier local avec `fetch()`
- vérifier le statut d’une réponse
- traiter une erreur sans laisser une page vide
- expliquer une API avec les mots requête et réponse
- comprendre les limites CORS
- distinguer navigateur et serveur
- expliquer le rôle facultatif de PHP
- décrire les composants d’une PWA statique
- préparer un projet pour le déploiement

## Message d’ouverture

Lors de la Séance 18, le contenu était écrit directement dans la page. Aujourd’hui, nous allons apprendre à placer les données dans un fichier séparé. Le mini-site pourra alors afficher, filtrer et faire évoluer ces données sans réécrire toute la structure HTML.

## Déroulement chronométré

| Temps | Étape | Action du formateur | Production du candidat |
|---:|---|---|---|
| 0–10 min | Rappel | Revenir sur HTML, CSS, JavaScript et mini-site V1 | Identifier les trois fichiers |
| 10–30 min | JSON | Expliquer clé-valeur, objet, tableau et validation | Lire puis modifier une entrée |
| 30–55 min | `fetch()` | Montrer requête, réponse, statut et conversion JSON | Charger `data.json` |
| 55–70 min | Interface robuste | Provoquer les états vide et erreur | Observer et expliquer les messages |
| 70–85 min | API et CORS | Comparer fichier local, API publique et API protégée | Formuler les différences |
| 85–95 min | PHP facultatif | Montrer `api.php` et le rôle du serveur | Repérer ce qui s’exécute côté serveur |
| 95–112 min | PWA et déploiement | Présenter manifeste, service worker, cache et HTTPS | Vérifier les fichiers préparatoires |
| 112–120 min | Preuve | Faire compléter la preuve 19 | Documenter résultat et difficultés |

## Explication simple des notions

### JSON

JSON est un format texte destiné à organiser et échanger des données. Une propriété associe une clé à une valeur. Un objet regroupe des propriétés. Un tableau regroupe plusieurs valeurs ou objets.

Exemple :

```json
{
  "titre": "Atelier Prompt Maître",
  "niveau": "Débutant",
  "horsLigne": true
}
```

Règles à montrer : guillemets doubles, absence de commentaire, pas de virgule après la dernière propriété et encodage UTF-8.

### API et `fetch()`

Une API offre un point d’accès à des données ou à une fonction. Le navigateur envoie une requête. Le service renvoie une réponse et un statut.

Séquence minimale :

```javascript
const response = await fetch('./data/data.json');
if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
const data = await response.json();
```

`fetch()` ne rejette pas automatiquement la promesse pour tous les statuts HTTP d’erreur. Il faut contrôler `response.ok`.

### CORS

CORS est une politique appliquée par le navigateur pour contrôler les requêtes entre origines différentes. Le propriétaire du serveur distant décide quelles origines sont autorisées. Le front-end ne peut pas contourner légitimement un refus CORS.

### API publique et API protégée

- API publique : accès sans secret ou avec règles publiques limitées
- API protégée : accès contrôlé par une clé, un jeton ou une session
- règle : une clé privée ne doit jamais être intégrée dans le JavaScript envoyé au navigateur

### PHP

Le navigateur exécute HTML, CSS et JavaScript. PHP s’exécute sur un serveur compatible. Il peut recevoir un formulaire, valider les données, protéger un secret et produire une réponse JSON.

### Déploiement

Le projet local devient public lorsqu’il est transféré vers un hébergement relié à une adresse web. Avant publication, contrôler les chemins, les liens, le mobile, la console, les données sensibles, le manifeste et le service worker.

### PWA statique

- `manifest.webmanifest` décrit le nom, les icônes, le démarrage et l’apparence installée
- le service worker intercepte certaines requêtes et gère le cache
- `offline.html` informe l’utilisateur lorsque la ressource demandée n’est pas disponible
- HTTPS est requis en production
- une PWA statique ne remplace pas un serveur, une base de données ou un système de comptes

## Démonstration guidée

1. Ouvrir `data/data.json` et expliquer sa structure.
2. Ouvrir `js/app.js` et repérer `fetch()`, `response.ok` et `response.json()`.
3. Lancer le serveur local.
4. Montrer l’état de chargement.
5. Montrer l’état de succès.
6. Remplacer temporairement le tableau par `[]` pour montrer l’état vide.
7. Modifier temporairement le chemin du fichier pour montrer l’état d’erreur.
8. Restaurer les fichiers.
9. Inspecter le manifeste dans les outils du navigateur.
10. Enregistrer le service worker et tester le rechargement hors connexion.

## Erreurs fréquentes

- ouvrir la page par double-clic puis conclure que `fetch()` ne fonctionne pas
- écrire un JSON invalide
- oublier `await response.json()`
- ne pas contrôler `response.ok`
- masquer l’erreur dans la console sans message utilisateur
- utiliser un chemin absolu incompatible avec un sous-dossier
- mettre une clé secrète dans `app.js`
- confondre cache hors connexion et stockage permanent de toutes les données
- modifier le service worker sans changer la version du cache

## Travail préparatoire pour la Séance 20

Chaque candidat choisit son projet, remplace les données fictives, vérifie le responsive, prépare deux icônes PWA, complète sa preuve puis apporte une version prête pour test et déploiement.

