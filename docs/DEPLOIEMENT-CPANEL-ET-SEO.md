# Déploiement cPanel et référencement S19

Adresse communiquée par le pilote : **https://clprepas.com/atelier-seance-19-V2/**. La modernisation prépare les fichiers ; aucun transfert vers le serveur n’a été réalisé.

## Construire et transférer

1. Depuis la racine, exécuter `npm ci`, puis `npm run check` et `npm run release:local` si une copie de livraison est souhaitée.
2. Dans cPanel, repérer le dossier qui correspond réellement à `/atelier-seance-19-V2/`. Selon l’hébergement, il peut être sous `public_html/` ; vérifier le domaine et le document root avant toute opération.
3. Sauvegarder la version en place et relever le service worker et son périmètre. Conserver cette sauvegarde hors du dossier public.
4. Transférer **le contenu de `dist/`**, avec ses fichiers cachés dont `.htaccess`. Ne pas transférer la source Vite, `.git`, `.env` ou `node_modules`.
5. Conserver l’arborescence et les noms des fichiers sous `assets/`. Transférer les nouveaux assets avant `index.html` et `service-worker.js`, puis conserver temporairement les anciens assets pour les onglets encore ouverts.
6. Vérifier en HTTPS la page, le JSON, le manifeste, les téléchargements, la console et le service worker. Ne retirer les anciennes ressources qu’après vérification de la transition.

`dist/` est statique : aucun processus Node.js n’est nécessaire sur cPanel. Le PHP historique ne fait pas partie de l’application construite.

## SEO et changement d’adresse

`site.config.json` contient titre, description, auteur et URL publique. Vite produit l’URL canonique, les métadonnées Open Graph et Twitter, le JSON-LD `LearningResource`, `robots.txt` et `sitemap.xml`. Le contenu principal est aussi présent dans le HTML ; les cartes JSON restent une interaction du laboratoire.

Pour un autre hébergement, modifier `publicUrl` ou définir `SITE_URL`. Une adresse HTTPS sans secret, paramètres ni fragment est exigée. Pour une préproduction, définir `SITE_INDEXABLE=false` ; cela produit `noindex` et exclut le site du sitemap. Un refus dans robots.txt ne protège pas un fichier privé.

Les liens de ressources sont relatifs et le build utilise `base: './'`, ce qui permet de servir le même dossier sous un sous-chemin. Pour un autre site officiel, reconstruire avec sa propre URL canonique. L’indexation effective et le classement ne sont pas garantis par ces balises.

Le `robots.txt` livré dans le sous-dossier documente la configuration de cette distribution. Pour les robots de recherche, vérifier aussi le `robots.txt` placé à la racine du domaine et, si nécessaire, y déclarer le sitemap ou le soumettre dans Search Console. Cette procédure ne modifie pas la configuration globale de `clprepas.com`.

## Installer et éprouver le cache

1. Charger en ligne la page construite, attendre le message de préparation du mode application, puis contrôler le cache.
2. Installer si le navigateur le permet, ou utiliser son menu. Documenter appareil et navigateur.
3. Couper le réseau dans les outils de développement, recharger l’accueil et vérifier les cartes et les flashcards. Une simple indication « hors connexion » ne prouve pas le succès.
4. Demander une page non précachée et contrôler le message de repli. Les documents externes et les fixtures de test ne sont pas garantis hors connexion.
5. Publier une nouvelle construction, reprendre en ligne, puis utiliser le bouton de mise à jour lorsqu’une version attend. Vérifier le contenu et le cache après activation.

Le nom du cache contient le périmètre et une empreinte du contenu construit. Le service worker ne supprime que les anciennes versions de **ce** périmètre. Les caches du démonstrateur historique et des autres applications ne sont pas supprimés automatiquement. Ne pas vider tous les caches du domaine pour mettre à jour S19.

## Revenir à une version précédente

Reprendre une source taguée ou une livraison conservée, reconstruire si nécessaire, puis transférer son contenu après sauvegarde. La révision de cache change avec le contenu. Rejouer les essais d’activation et hors connexion ; ne pas se limiter à constater que l’ancienne page est visible dans un onglet.

## Références officielles

- [Vite — construction et chemin public](https://vite.dev/guide/build)
- [Bootstrap et Vite](https://getbootstrap.com/docs/5.3/getting-started/vite/)
- [MDN — cycle de vie du service worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)
- [Google Search Central — URL canonique](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
