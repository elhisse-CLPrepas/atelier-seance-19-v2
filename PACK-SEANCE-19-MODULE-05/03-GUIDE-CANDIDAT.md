# Guide candidat — Produire le mini-site V2

## Votre mission

Faire évoluer votre mini-site V1 vers une version pilotée par les données et préparée pour une installation PWA.

## Ce que vous devez comprendre

- HTML réserve la zone d’affichage.
- CSS présente les cartes et les états.
- JSON contient les données.
- JavaScript charge, contrôle et affiche les données.
- Le manifeste décrit l’application installable.
- Le service worker prépare le fonctionnement hors connexion.

## Étapes de production

### 1. Préserver votre V1

Dupliquez le dossier avant de commencer. Travaillez dans `mini-site-v2`.

### 2. Créer `data/data.json`

Placez-y trois à six entrées fictives liées à votre projet. N’utilisez aucune donnée personnelle sensible.

### 3. Préparer l’interface

Ajoutez dans `index.html` :

- une zone d’état avec `role="status"`
- un conteneur de cartes
- un bouton pour relancer le chargement

Vérifiez également les métadonnées essentielles dans `<head>` :

- langue du document avec `lang="fr"`
- encodage UTF-8
- adaptation mobile avec `viewport`
- titre précis et description utile
- couleur de thème
- lien vers `manifest.webmanifest`

Les métadonnées de partage social restent facultatives. Ne les ajoutez que si l’URL, le titre, la description et l’image de partage sont réels et validés.

### 4. Charger les données

Dans `app.js`, utilisez `fetch('./data/data.json')`. Contrôlez `response.ok`. Convertissez la réponse avec `response.json()`.

### 5. Afficher quatre états

- chargement
- succès
- vide
- erreur

### 6. Produire des flashcards interactives

Transformez certaines données validées en flashcards pédagogiques de haut niveau. Chaque flashcard doit présenter une notion au recto et son explication au verso.

- générez les flashcards depuis le JSON plutôt que de recopier leur contenu dans le HTML
- utilisez un vrai bouton pour l’action « Retourner la carte »
- rendez l’action utilisable au clavier et compréhensible par un lecteur d’écran
- ne révélez aucune information uniquement au survol de la souris
- conservez un contraste lisible sur les deux faces

Ajoutez une animation courte et discrète avec CSS. Prévoyez une version sans retournement ni transition lorsque l’utilisateur active `prefers-reduced-motion`.

### 7. Utiliser Bootstrap de manière contrôlée

Le cœur du projet doit d’abord fonctionner en HTML, CSS et JavaScript natifs. Bootstrap est une extension facultative destinée à améliorer ou comparer la mise en page.

Si vous l’utilisez :

- référencez une version précise depuis la documentation officielle ou utilisez une copie locale
- conservez les attributs de sécurité et de compatibilité recommandés pour une ressource distante
- chargez uniquement les fichiers réellement nécessaires
- n’utilisez pas une classe sans pouvoir expliquer son effet
- documentez la version, la source et les composants employés
- vérifiez que le site reste cohérent avec les styles personnalisés du projet

### 8. Tester

Utilisez un serveur local. Ouvrez la console du navigateur. Vérifiez le mobile et la navigation au clavier.

Testez aussi le retournement des flashcards au clavier, la version avec animations réduites et, si Bootstrap est utilisé, l’absence de conflit visuel ou fonctionnel.

### 9. Préparer la PWA

Vérifiez :

- `manifest.webmanifest`
- deux icônes 192 × 192 et 512 × 512
- `service-worker.js`
- `offline.html`
- chemins relatifs

### 10. Documenter

Complétez `05-web/preuve-19-approfondissement.md` avec les fichiers modifiés, les tests, une difficulté, une correction et votre prochaine action. Indiquez aussi les métadonnées ajoutées, le comportement des flashcards et, le cas échéant, la référence Bootstrap utilisée.

## Critères de réussite

- le JSON est valide
- les cartes sont générées depuis les données
- les métadonnées essentielles sont présentes et cohérentes
- les flashcards sont générées depuis le JSON et utilisables au clavier
- l’animation respecte `prefers-reduced-motion`
- toute utilisation de Bootstrap est facultative, référencée et expliquée
- l’utilisateur voit un message utile dans chaque état
- aucune erreur critique ne reste dans la console
- aucune donnée sensible ni clé privée n’est présente
- vous pouvez expliquer le rôle de chaque fichier

## Phrase de maîtrise

Je ne me contente pas d’obtenir une page qui fonctionne. Je sais d’où viennent les données, comment elles sont contrôlées et ce que je dois vérifier avant la publication.
