# Préparation du déploiement cPanel

> **Procédure historique.** La cible actuelle est `https://clprepas.com/atelier-seance-19-V2/`. Pour la version Vite, transférer le contenu de `dist/` selon le [guide actuel cPanel et SEO](../docs/DEPLOIEMENT-CPANEL-ET-SEO.md). Les chemins et le domaine proposés ci-dessous appartiennent à l’archive et ne doivent pas servir de cible actuelle.

## Cible proposée

- Dossier serveur : `public_html/app-module-05/`
- Adresse publique : `https://cprepas.com/app-module-05/`
- Type : PWA statique avec exemple PHP facultatif

## Avant le transfert

1. Conserver une copie de la version actuellement publiée.
2. Vérifier que tous les chemins commencent par `./` ou restent relatifs.
3. Garder `start_url` et `scope` à `./`.
4. Modifier le nom du cache à chaque publication importante.
5. Supprimer toute donnée de test qui ne doit pas être publique.
6. Vérifier que le domaine utilise HTTPS.

## Transfert manuel

1. Ouvrir le Gestionnaire de fichiers cPanel.
2. Ouvrir `public_html`.
3. Créer ou ouvrir `app-module-05`.
4. Transférer le contenu du dossier `demonstrateur-mini-site-v2`.
5. Conserver `index.html` directement à la racine du sous-dossier.
6. Vérifier que les sous-dossiers `css`, `js`, `data` et `assets` sont présents.
7. Ouvrir l’adresse publique dans une fenêtre privée.

## Contrôle après publication

- [ ] La page d’accueil répond en HTTPS.
- [ ] Les styles et les cartes sont visibles.
- [ ] Le JSON est chargé sans erreur.
- [ ] Le manifeste est détecté.
- [ ] Le service worker a pour périmètre `/app-module-05/`.
- [ ] L’installation est proposée sur un navigateur compatible.
- [ ] Le rechargement hors connexion fonctionne pour l’enveloppe prévue.
- [ ] Aucune autre application du domaine n’est affectée.

## Mise à jour

Changer par exemple :

```javascript
const CACHE_NAME = 'lnia-module05-seance19-v4';
```

Transférer ensuite les fichiers modifiés. Ouvrir les outils du navigateur puis contrôler l’activation du nouveau service worker.

## Retour arrière

Si une anomalie bloquante apparaît :

1. remettre la sauvegarde précédente
2. restaurer l’ancien nom de cache si nécessaire
3. tester l’adresse publique en navigation privée
4. documenter l’incident avant une nouvelle tentative

## Validation

Ce guide ne déclenche aucun transfert. La publication reste une décision humaine.
