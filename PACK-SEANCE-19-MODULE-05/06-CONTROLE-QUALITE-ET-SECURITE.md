# Contrôle qualité et sécurité

## Légende

- `[x]` : contrôle vérifié dans les fichiers ou par exécution locale
- `[ ]` : contrôle visuel ou décision humaine restant à confirmer
- `SANS OBJET` : contrôle non applicable au démonstrateur actuel

## Contrôle technique et données

- [x] La page et les ressources principales répondent avec un statut HTTP 200.
- [x] Le JSON est valide et contient trois objets.
- [x] Chaque objet respecte le schéma attendu : `id`, `titre`, `description`, `categorie`, `niveau`, `lien`, `question` et `reponse`.
- [x] Les identifiants sont uniques et limités aux caractères autorisés.
- [x] Le chemin vers `data.json` est relatif et correct.
- [x] `response.ok` est contrôlé.
- [x] Les données reçues sont validées avant affichage.
- [x] Les liens vides, relatifs, HTTP et HTTPS sont gérés ; les autres protocoles sont refusés.
- [x] Les cartes et les flashcards utilisent `textContent` et `createElement` plutôt que `innerHTML`.
- [x] Les états chargement, succès, vide et erreur sont implémentés.
- [x] Les quatre états sont observés successivement dans le navigateur.
- [x] Le bouton Réessayer est activé et testé après une erreur réelle.
- [x] La console du navigateur ne contient aucune erreur critique après restauration des fichiers.

## Contrôle des métadonnées

- [x] La langue du document est déclarée avec `lang="fr"`.
- [x] L’encodage UTF-8 est déclaré.
- [x] La métadonnée `viewport` est présente.
- [x] Le titre et la description sont précis et cohérents.
- [x] La couleur de thème est déclarée.
- [x] Le manifeste est lié depuis `index.html`.
- [x] L’icône principale est référencée.
- [ ] Le manifeste et les métadonnées sont inspectés dans les outils du navigateur.

## Contrôle des flashcards et de l’accessibilité

- [x] Les questions et les réponses sont générées depuis le JSON.
- [x] Chaque flashcard utilise un vrai bouton.
- [x] Chaque bouton utilise `aria-expanded` et `aria-controls`.
- [x] La réponse utilise un identifiant unique et un état `aria-hidden` cohérent.
- [x] Le focus clavier possède un style visible.
- [x] Les boutons ont un libellé explicite.
- [x] Le message normal utilise `role="status"`.
- [x] Le message d’erreur utilise `role="alert"`.
- [x] Les contrastes principaux contrôlés sont supérieurs au seuil WCAG AA de 4,5:1.
- [x] Une règle `prefers-reduced-motion` supprime les transitions.
- [x] Le retournement de chaque flashcard est testé à la souris.
- [x] Le retournement de chaque flashcard est testé avec Tabulation, Entrée et Espace.
- [x] La lecture des questions, boutons et réponses est vérifiée avec une technologie d’assistance.
- [x] Le comportement avec animations réduites est confirmé dans le navigateur.

## Contrôle responsive

- [x] Une règle responsive adapte les titres, les boutons, les cartes et les flashcards.
- [ ] La lecture est contrôlée à 320 px de largeur.
- [x] Aucun défilement horizontal non prévu n’apparaît.
- [x] La mise en page est contrôlée sur mobile, tablette et écran large.

### Procédure de contrôle à 320 px

1. Ouvrir `http://localhost:8080/` dans Chrome ou Edge.
2. Appuyer sur `F12` ou `Ctrl+Maj+I` pour ouvrir les outils de développement.
3. Appuyer sur `Ctrl+Maj+M` pour activer la barre d’outils des appareils.
4. Choisir le mode `Responsive`.
5. Saisir `320` dans le champ de largeur et conserver une hauteur d’au moins `700`.
6. Recharger la page puis la parcourir du titre jusqu’au pied de page.
7. Vérifier la lisibilité, les flashcards, les boutons, le focus et l’absence de défilement horizontal.

## Contrôle de Bootstrap

- [x] Le démonstrateur fonctionne avec un socle HTML, CSS et JavaScript natifs.
- [x] Aucune ressource Bootstrap distante n’est chargée par le démonstrateur.
- [x] Le README explique que Bootstrap est facultatif et doit être versionné, référencé et documenté.
- [x] Le risque hors connexion d’un chargement depuis un CDN est expliqué.
- SANS OBJET : contrôle d’une version Bootstrap active, car Bootstrap n’est pas chargé dans la version de référence.

## Contrôle PWA et cache

- [x] `manifest.webmanifest` est valide avec `start_url` et `scope` à `./`.
- [x] Les icônes PNG mesurent 192 × 192 et 512 × 512.
- [x] Le service worker est enregistré avec un chemin relatif.
- [x] Le cache est versionné avec `lnia-module05-seance19-v4`.
- [x] Les écritures importantes dans le cache sont attendues.
- [x] Les réponses d’erreur ne sont pas ajoutées au cache.
- [x] Seuls les anciens caches portant le préfixe du projet sont supprimés.
- [x] Toutes les ressources déclarées dans l’enveloppe applicative existent.
- [x] La page `offline.html` répond avec un statut HTTP 200.
- [x] L’installation du service worker est confirmée dans le navigateur.
- [ ] Le périmètre réel du service worker est inspecté.
- [ ] Le rechargement hors connexion est testé après une première mise en cache.

## Contrôle de sécurité

- [x] Aucun mot de passe, clé API, jeton d’accès ou valeur de type `Bearer` n’a été détecté dans les fichiers textuels.
- [x] Le JSON ne contient aucune donnée personnelle sensible.
- [x] Aucune information réelle d’un candidat n’est intégrée au démonstrateur.
- [x] Aucun contournement de CORS n’est proposé.
- [x] Les contenus JSON ne sont pas injectés avec `innerHTML`.
- [x] Les protocoles de liens dangereux sont refusés avant affichage.
- [ ] L’historique Git est contrôlé si le pack est placé ultérieurement dans un dépôt.

## Vérification humaine à exécuter

1. Lancer le démonstrateur depuis un serveur HTTP local.
2. Tester successivement le succès, le tableau vide, l’erreur 404, le JSON invalide et le schéma invalide.
3. Tester toutes les commandes avec la souris puis uniquement au clavier.
4. Activer la réduction des animations et vérifier les flashcards.
5. Contrôler la page à 320 px, sur tablette et sur écran large.
6. Inspecter la console, le manifeste, le service worker, son périmètre et le cache.
7. Activer le mode hors connexion puis recharger la page.

Résultat observé :

- Adresse locale : `http://localhost:8080/`
- Navigateur et version : à préciser
- Testeur : validation humaine par l’utilisateur
- Date : 2 août 2026
- Résultats réussis : affichage de succès, flashcards à la souris et au clavier, console sans erreur critique, service worker activé
- Contrôles restant ouverts : largeur 320 px, périmètre du service worker et rechargement hors connexion
- Corrections appliquées : port 8080, titre « Du mini-site à l’Application-PWA », icônes et couverture S20-M5, logo LN-IA, pied de page enrichi, métadonnées Open Graph, cache PWA `v4`

## Contrôle avant déploiement

- [ ] Une copie de sauvegarde de la version publiée existe.
- [ ] L’URL cible et le sous-dossier sont confirmés.
- [ ] Les chemins relatifs sont testés dans le sous-dossier définitif.
- [ ] HTTPS est actif sur la destination.
- [x] Les icônes 192 × 192 et 512 × 512 sont présentes.
- [x] Le nom du cache a été versionné.
- [x] Le plan de retour arrière est documenté dans le guide de déploiement.
- [ ] La validation humaine finale est obtenue.

## Seuil de décision

- Bloquant : secret exposé, page inaccessible, JSON non chargé, erreur console critique, lien dangereux accepté ou service worker hors périmètre
- Important : schéma non validé, problème mobile, flashcard inaccessible, état d’erreur absent ou animations imposées
- Mineur : détail visuel ou formulation sans effet sur l’usage

## Décision actuelle

- Contrôles déterministes : RÉUSSIS
- Vérification visuelle et interactive : PARTIELLEMENT RÉUSSIE — 320 px et hors connexion à confirmer
- Déploiement : NON AUTORISÉ À CE STADE

Décision : **PRÊT POUR VALIDATION HUMAINE**
