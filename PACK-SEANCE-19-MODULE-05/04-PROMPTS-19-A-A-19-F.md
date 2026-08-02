# Prompts opérationnels — Séance 19

## Mode d’emploi

Exécutez les prompts dans l’ordre. Après chaque étape, examinez les changements, lancez les tests et validez humainement avant de poursuivre.

Remplacez les champs entre crochets par vos informations. Ne transmettez aucun secret ni donnée personnelle sensible.

## PROMPT 19-A — Auditer et cadrer le mini-site V1

```text
Tu es développeur web pédagogique dans le cadre LN-IA.

Examine le dossier de mon mini-site V1 sans supprimer ni réécrire inutilement les fichiers existants.

Contexte du projet : [décrire le projet]
Public : [décrire le public]
Objectif de la page : [décrire l’objectif]

Mission :
1. inventorier les fichiers existants
2. expliquer le rôle de chaque fichier
3. repérer les contenus qui peuvent être déplacés vers data/data.json
4. auditer les métadonnées présentes dans head : langue, encodage, viewport, titre, description, couleur de thème et manifeste
5. repérer les contenus qui peuvent devenir des flashcards question-réponse
6. proposer la structure minimale du mini-site V2
7. repérer une éventuelle utilisation de Bootstrap et identifier sa version, sa source et les composants employés
8. signaler les informations manquantes
9. repérer tout secret ou donnée sensible sans l’afficher dans ta réponse
10. proposer un plan de modification fichier par fichier

Contraintes :
- construire et valider d’abord le cœur en HTML, CSS et JavaScript natifs
- code simple et commenté
- ne pas ajouter de framework au cœur obligatoire
- traiter Bootstrap uniquement comme une extension facultative après validation du socle natif
- ne proposer pour Bootstrap qu’une version précise issue de la documentation officielle ou une copie locale clairement identifiée
- aucun déploiement
- aucune invention de contenu métier
- respecter les fichiers existants

Termine par une checklist de validation humaine. N’applique aucun changement avant mon accord.
```

## PROMPT 19-B — Construire et valider `data.json`

```text
À partir des contenus validés de mon mini-site, crée data/data.json.

Le fichier doit contenir un tableau de [3 à 6] objets. Chaque objet doit utiliser le même schéma :
- id unique
- titre
- description
- categorie
- niveau
- lien facultatif
- question
- reponse

Les champs question et reponse serviront à produire une flashcard pédagogique. La question doit tester une notion précise. La réponse doit être concise, exacte et compréhensible sans information cachée au survol.

Utilise seulement les contenus que je fournis. Si une donnée manque, place une valeur explicite comme "À compléter" et signale-la.

Contrôles obligatoires :
- JSON valide
- guillemets doubles
- aucune virgule finale
- aucun commentaire dans le JSON
- encodage UTF-8
- aucune donnée sensible
- identifiants uniques
- même schéma pour tous les objets
- types de valeurs cohérents
- aucun lien utilisant un protocole dangereux

Fournis le fichier complet puis explique brièvement le schéma, la manière dont il alimentera les cartes et les flashcards, et une procédure de validation.
```

## PROMPT 19-C — Intégrer `fetch()` et générer les cartes

```text
Intègre le chargement de ./data/data.json dans mon mini-site avec JavaScript natif.

Exigences :
- utiliser async/await et fetch()
- tester response.ok
- convertir la réponse avec response.json()
- vérifier que la donnée reçue est un tableau
- valider le schéma et le type de chaque objet avant affichage
- refuser ou ignorer proprement un lien dont le protocole n’est pas autorisé
- générer les cartes sans utiliser innerHTML avec des contenus non fiables
- générer les flashcards question-réponse depuis le même JSON
- utiliser textContent et createElement
- utiliser un vrai bouton pour retourner chaque flashcard
- rendre le retournement utilisable au clavier et compréhensible par un lecteur d’écran
- ajouter une animation CSS courte et une variante sans animation avec prefers-reduced-motion
- conserver les fonctions existantes qui ne sont pas concernées
- commenter les parties difficiles

Métadonnées essentielles à vérifier ou compléter dans index.html :
- lang="fr"
- charset UTF-8
- viewport
- title précis
- meta description utile
- theme-color
- lien vers manifest.webmanifest

Bootstrap reste facultatif. Le socle doit fonctionner sans lui. S’il est déjà validé pour le projet, utilise une version précise provenant de la documentation officielle ou une copie locale, conserve les attributs de sécurité recommandés pour les ressources distantes et explique chaque composant utilisé.

L’interface doit afficher quatre états :
1. chargement
2. succès avec le nombre d’éléments
3. tableau vide
4. erreur avec un bouton Réessayer

Fournis seulement les modifications nécessaires pour index.html, js/app.js et css/styles.css. Explique chaque modification, distingue le socle natif de l’extension Bootstrap éventuelle et donne une procédure de test par serveur local.
```

## PROMPT 19-D — Tester les réponses, erreurs et limites API

```text
Agis comme contrôleur qualité web.

Construis un protocole de test pour mon chargement JSON avec fetch(). Le protocole doit couvrir :
- succès HTTP
- fichier introuvable
- JSON invalide
- tableau vide
- donnée reçue qui n’est pas un tableau
- objet dont le schéma ou les types sont invalides
- lien absent, relatif, HTTP ou HTTPS
- rejet d’un protocole de lien dangereux
- bouton Réessayer
- message accessible avec role=status ou role=alert
- génération des flashcards depuis le JSON
- retournement des flashcards à la souris et au clavier
- compréhension des deux faces par un lecteur d’écran
- contraste des deux faces
- animation normale et comportement avec prefers-reduced-motion
- présence et cohérence des métadonnées essentielles
- fonctionnement du socle sans Bootstrap
- absence de conflit si Bootstrap est utilisé
- console sans erreur critique après restauration

Ajoute une explication simple de requête, réponse, statut HTTP et CORS.

Compare ensuite :
- fichier JSON local
- API publique
- API protégée

Rappelle qu’une clé privée ne doit jamais être placée dans le navigateur. Ne propose aucun contournement de CORS et n’utilise aucune vraie clé.

Produis un tableau de résultats à compléter avec : test, manipulation, résultat attendu, résultat observé et statut.
```

## PROMPT 19-E — Préparer la PWA statique

```text
Prépare mon mini-site V2 pour devenir une PWA statique simple.

Crée ou révise :
- manifest.webmanifest
- service-worker.js
- offline.html
- enregistrement du service worker dans js/app.js
- références aux icônes 192x192 et 512x512
- métadonnées PWA correspondantes dans index.html

Contraintes :
- utiliser des chemins relatifs compatibles avec un sous-répertoire
- start_url "./"
- scope "./"
- strategy simple de cache de l’enveloppe de l’application
- ne pas mettre en cache une réponse d’erreur
- versionner le nom du cache
- attendre correctement les écritures importantes dans le cache
- ne pas prétendre garantir le hors connexion pour une API distante
- ne pas prétendre garantir hors connexion une ressource Bootstrap chargée depuis un CDN
- préférer une copie locale des fichiers Bootstrap validés si le fonctionnement hors connexion doit les inclure
- ne pas supprimer les caches d’autres applications
- ne pas ajouter PHP
- ne pas déployer

Explique le cycle installation, activation et interception. Donne les tests à effectuer dans les outils du navigateur et signale les limites de la PWA statique.
```

## PROMPT 19-F — Auditer, documenter et préparer le déploiement

```text
Effectue l’audit final de mon mini-site V2 préparé comme PWA.

Contrôle :
- structure des fichiers
- chemins relatifs
- HTML valide et sémantique
- métadonnées essentielles complètes et cohérentes
- responsive
- navigation au clavier
- contraste et messages d’état
- chargement JSON
- validation du schéma de chaque objet JSON
- validation des protocoles de liens
- gestion d’erreur
- flashcards générées depuis le JSON
- retournement accessible à la souris, au clavier et aux technologies d’assistance
- animation compatible avec prefers-reduced-motion
- socle fonctionnel sans Bootstrap
- version, source, attributs de sécurité et composants documentés si Bootstrap est utilisé
- manifeste
- enregistrement du service worker
- hors connexion prévu
- absence de secret et de donnée sensible
- README et preuve 19

Produis :
1. liste des anomalies classées en bloquantes, importantes et mineures
2. corrections minimales proposées
3. procédure de test local
4. checklist avant publication
5. arborescence à transférer vers l’hébergement
6. plan de retour arrière

Ne publie rien. Ne modifie aucun dépôt distant. Termine exactement par : PRÊT POUR VALIDATION HUMAINE.
```
