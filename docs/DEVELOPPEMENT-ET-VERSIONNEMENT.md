# Développement et versionnement S19

Ce dépôt Git est indépendant du dépôt de l’atelier principal. Son remote `origin` est `https://github.com/elhisse-CLPrepas/atelier-seance-19-v2.git`. L’historique du clone initial `https://github.com/elhisse-CLPrepas/atelier-seance-19.git` est conservé ; les nouvelles productions sont publiées dans le dépôt V2. Les sources de la version Vite sont à la racine ; le dossier `PACK-SEANCE-19-MODULE-05/` conserve le démonstrateur historique.

## Reprendre un clone local ou distant

Node.js 22.12 ou supérieur et npm sont nécessaires pour développer. Depuis la racine de ce dépôt :

```powershell
npm ci
npm run dev
```

Ouvrir `http://127.0.0.1:5174/`. Bootstrap est importé depuis npm et compilé localement ; aucun CDN n’est requis au chargement. Le développement ne crée pas de service worker. Pour tester l’installation et le cache :

```powershell
npm run check
npm run preview
```

Ouvrir `http://127.0.0.1:4174/`. Le test PWA se fait sur cette version construite ou sur une copie de `dist/` servie par HTTP local. Un double-clic ne suffit pas.

## Préparer une évolution Git

Le dossier local est nommé `atelier-seance-19-v2`. Son renommage ne change ni le dépôt distant ni l’URL cPanel. Ces commandes permettent de préparer une évolution locale ; le push reste une action distincte :

```powershell
git status
git switch -c evolution/ma-modification
# Modifier les sources, puis vérifier.
npm run check
git diff --check
git add index.html src public tools tests docs package.json package-lock.json vite.config.js site.config.json .env.example .gitignore .github README.md
git diff --cached --stat
git commit -m "Améliorer le démonstrateur S19"
git push -u origin evolution/ma-modification
```

Ouvrir ensuite une pull request sur GitHub. La CI exécute les tests, la construction et les contrôles, puis conserve une distribution en artefact. Elle ne déploie pas sur cPanel et n’utilise aucun identifiant d’hébergement.

Ne jamais versionner `.env`, `node_modules/`, `dist/` ni les dossiers de livraison. Les ressources `public/supports/` sont versionnées pour qu’un clone autonome puisse construire sans dépendre du dossier parent.

## Synchroniser les documents de l’atelier

Dans l’installation complète, `npm run sync:atelier` recopie les trois documents pratiques, le guide Word/PDF et la preuve de référence depuis le dossier parent. `public/supports/SOURCES.json` conserve leurs empreintes. Dans un clone autonome, le script conserve les copies déjà versionnées si les sources du parent sont absentes.

Ce script remet aussi les données initiales et les fixtures de simulation : conserver vos données personnelles dans une branche ou un autre fichier avant de le relancer. Il ne modifie jamais les originaux du parent ni le pack historique.

## Numéroter une livraison

Modifier la version avec `npm version patch --no-git-tag-version` pour une correction, `minor` pour un ajout compatible, ou `major` pour une rupture. Vérifier et commiter ensemble `package.json` et `package-lock.json`.

`npm run release:local` conserve une copie de `dist/` sous `releases/s19-v<version>-<révision>/`, avec les empreintes SHA-256 et le commit source connu. Si l’arbre est modifié, le manifeste l’indique explicitement. Une livraison existante n’est pas écrasée.

La révision du dossier de livraison couvre tous les fichiers, y compris les guides. Elle est distincte de la révision du cache, qui couvre l’enveloppe précachée. Une correction de document peut ainsi être conservée sans prétendre à une modification du code de l’application.

Après fusion d’un commit réellement vérifié, les commandes `git tag -a v2.0.0 -m "S19 Vite PWA"` et `git push origin v2.0.0` permettent de repérer une version distante. Adapter le numéro et ne pas déplacer un tag déjà diffusé.

Pour reprendre un ancien tag sans toucher au travail courant, utiliser un dossier séparé avec `git worktree add ../s19-reprise-v2 v2.0.0`. L’ancien dossier du pack reste une référence historique, pas la source active du build.

## Vérifications déjà documentées

La [recette navigateur locale](RECETTE-NAVIGATEUR-S19.json) décrit les contrôles réalisés sur Chromium : scénarios, clavier, écran étroit, cache, rechargement hors connexion et mise à jour entre deux périmètres. Les tests automatiques `npm test` restent rejouables dans ce dépôt. L’installation effective sur un téléphone et le transfert cPanel ne sont pas déclarés réalisés par cette recette.
