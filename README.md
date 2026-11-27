# S19 du mini-site à la PWA avec Vite et Bootstrap

**LN-IA · Module 05 · Édition du 27 novembre 2026 · Version source 2.0.0**

[![Vérification et publication](https://github.com/elhisse-CLPrepas/atelier-seance-19-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/elhisse-CLPrepas/atelier-seance-19-v2/actions/workflows/ci.yml)

**[Ouvrir la PWA sur GitHub Pages](https://elhisse-clprepas.github.io/atelier-seance-19-v2/)** · [Dépôt V2](https://github.com/elhisse-CLPrepas/atelier-seance-19-v2) · [Guide de publication](docs/GITHUB-PAGES.md)

Ce dépôt contient le démonstrateur PWA associé à l’atelier S19. La version active utilise Vite, Bootstrap local, des données JSON validées, sept scénarios, des cartes et flashcards accessibles, un service worker versionné et les ressources pratiques de la séance.

Adresse cPanel communiquée par le pilote : **https://clprepas.com/atelier-seance-19-V2/**. Les changements locaux préparent une prochaine livraison ; ils ne constituent pas une mise à jour déjà transférée sur le serveur.

## Démarrer et construire

Prérequis de développement : Node.js 22.12 ou supérieur et npm. Depuis ce dossier :

```powershell
npm ci
npm run dev
```

Ouvrir `http://127.0.0.1:5174/`. Pour contrôler la version construite et la PWA :

```powershell
npm run check
npm run preview
```

Ouvrir `http://127.0.0.1:4174/`. Le mode développement ne crée pas de service worker. La construction produit `dist/`, autonome sur un serveur statique ; aucun Node.js n’est requis sur cPanel. Le double-clic ne remplace pas HTTP.

Sous PowerShell, utiliser `npm.cmd` à la place de `npm` si la politique locale bloque le script `npm.ps1`.

## Sources et sorties

```text
index.html                  structure et contenu principal
src/main.js                 interactions et préparation PWA
src/data.js                 contrat JSON et validation des liens
src/styles.css              thème LN-IA après Bootstrap
src/service-worker.js       worker construit avec les fichiers réels
public/data/                données normales et simulations séparées
public/assets/              images et icônes locales
public/supports/            guide PDF/Word, prompts et preuve de référence
public/manifest.webmanifest identité de l’application installable
site.config.json            titre, URL canonique et indexation
tools/                      SEO, construction, contrôle et livraison
tests/                      contrats, cache et isolation des périmètres
dist/                       distribution générée, ignorée par Git
PACK-SEANCE-19-MODULE-05/    pack historique conservé
```

Les trois ressources de ce démonstrateur utilisent les champs français `id`, `titre`, `description`, `categorie`, `niveau`, `question`, `reponse`, `lien`. Le laboratoire commun de l’atelier utilise un autre contrat enrichi en anglais avec six ressources : leurs JSON ne sont pas interchangeables.

## Manipuler et préparer S20

Observer succès, vide, 404, JSON invalide, réponse non-tableau, schéma invalide et lien dangereux. Après chaque erreur, revenir au succès. Les filtres et les flashcards utilisent les données validées ; les textes sont insérés avec `textContent`.

Dans l’aperçu de production, attendre la préparation du cache, puis tester le rechargement hors connexion. L’installation dépend du navigateur et de l’appareil. Une nouvelle version attend la commande du lecteur avant activation. Le cache est isolé par périmètre et son nom change avec le contenu construit.

Le parcours commun S19 reste centré sur JSON, HTTP et DOM ; cette PWA sert d’exemple pour observer installation, cache et mise à jour. En S20, conserver deux versions, faire essayer une tâche et motiver les corrections. Les résultats du laboratoire et les observations du participant restent distincts.

## Maintenir et versionner

- [Développement, branches Git, CI et livraisons locales](docs/DEVELOPPEMENT-ET-VERSIONNEMENT.md).
- [Déploiement cPanel, SEO, cache et retour arrière](docs/DEPLOIEMENT-CPANEL-ET-SEO.md).
- [Sources des supports diffusés](public/supports/SOURCES.json).
- [README historique avant modernisation](docs/README-HISTORIQUE-2026-08.md).

Ce dépôt conserve son propre historique Git et son origine GitHub. La CI vérifie et construit ; elle ne publie pas sur cPanel. Aucun commit, push ni transfert serveur n’est automatique dans les scripts locaux.

## Auteur et liens LN-IA

La rubrique « Auteur & LN-IA » relie la carte auteur publique, le projet LN-IA, CL Prépas, les réseaux sociaux et les contacts. Les adresses proviennent de `mon-dossier-challenge-Module05/05-AUTEUR-LN-IA` dans l’atelier parent ; elles sont intégrées aux deux interfaces (Vite et démonstrateur S20-M5) sans dépendance à un chemin Windows. Les destinations externes nécessitent Internet. Aucun message n’est envoyé automatiquement.
