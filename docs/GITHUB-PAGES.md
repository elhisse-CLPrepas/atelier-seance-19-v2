# Publication GitHub Pages · PWA S19 V2

- Dépôt : https://github.com/elhisse-CLPrepas/atelier-seance-19-v2
- Site : https://elhisse-clprepas.github.io/atelier-seance-19-v2/
- Déploiements : https://github.com/elhisse-CLPrepas/atelier-seance-19-v2/actions/workflows/ci.yml

Le dépôt V2 conserve l’historique du clone initial, mais son seul remote `origin` cible le nouveau dépôt. Aucun push vers le dépôt initial n’est nécessaire.

## Publication automatique

Pages utilise la source **GitHub Actions**. Chaque push sur `main` installe les dépendances verrouillées, exécute les tests, construit Vite, contrôle la distribution, puis publie uniquement `dist/`. Les pull requests exécutent les contrôles sans publier. Une exécution manuelle est également disponible dans Actions.

Le workflow utilise l’environnement `github-pages`, un jeton temporaire GitHub et des droits de publication limités au job de déploiement. Aucun jeton personnel dans le code, aucun dossier source ou secret à transférer.

La construction Pages définit `SITE_URL=https://elhisse-clprepas.github.io/atelier-seance-19-v2/` et `SITE_INDEXABLE=true`. Canonique, Open Graph, JSON-LD et sitemap correspondent à cette adresse. Les chemins relatifs permettent le chargement dans le sous-dossier du dépôt.

La valeur par défaut de `site.config.json` reste l’adresse cPanel pour ses futures livraisons. Le workflow Pages ne transfère rien vers cPanel. Le fichier `.htaccess` est destiné à Apache et n’est pas une configuration de GitHub Pages. Sur un site de projet GitHub, le fichier `robots.txt` du sous-dossier ne contrôle pas la racine du domaine.

## Publier une modification

Depuis `atelier-seance-19-v2` :

```powershell
npm.cmd run check
git diff
git add --all
git commit -m "Décrire la modification"
git push origin main
```

Attendre la réussite du workflow avant de partager la nouvelle version. Le README affiche son état et l’adresse du site.

## Recette après publication

1. Ouvrir l’URL HTTPS, vérifier les trois cartes, les sept scénarios, les flashcards et les liens auteur.
2. Contrôler le manifeste : `start_url` et `scope` sont relatifs à ce site.
3. Attendre la préparation du service worker, recharger hors connexion et vérifier les cartes.
4. Installer depuis le bouton ou le menu du navigateur lorsqu’il le permet.
5. Après une mise à jour, utiliser le bouton proposé pour activer la nouvelle version. Le cache est isolé par périmètre ; les autres PWA du domaine restent conservées.

Les liens externes et documents non précachés nécessitent une connexion. GitHub Pages est un hébergement statique : le PHP du pack historique ne s’y exécute pas et n’est pas livré dans `dist/`.

Référence : [workflows personnalisés GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
