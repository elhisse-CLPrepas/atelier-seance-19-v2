# Atelier — Séance 19 du Module 05

Pack pédagogique LN-IA consacré au passage d’un mini-site statique vers une mini-application pilotée par des données JSON et préparée pour devenir une Progressive Web App (PWA).

La séance 19 du Challenge 100 Jours montre comment séparer les données de l’interface, les charger avec `fetch()`, gérer les principaux états d’affichage et préparer une application web au fonctionnement hors connexion.

## Objectifs de la séance

À la fin de la séance, le participant doit pouvoir :

- lire et modifier un fichier JSON ;
- expliquer la séquence requête, réponse HTTP et conversion JSON ;
- charger des données locales avec `fetch()` ;
- afficher dynamiquement des cartes et des flashcards ;
- gérer les états chargement, succès, vide et erreur ;
- expliquer simplement les rôles d’une API, de CORS et de PHP ;
- identifier le manifeste, le service worker et le cache d’une PWA ;
- appliquer les contrôles essentiels avant un déploiement.

## Contenu du dépôt

| Élément | Rôle |
|---|---|
| `PACK-SEANCE-19-MODULE-05/00-LIRE-EN-PREMIER.md` | Point d’entrée et ordre d’utilisation du pack |
| `01-CADRAGE-ET-DECISIONS.md` | Périmètre et décisions pédagogiques |
| `02-GUIDE-FORMATEUR.md` | Déroulement chronométré sur 120 minutes |
| `03-GUIDE-CANDIDAT.md` | Support destiné aux participants |
| `04-PROMPTS-19-A-A-19-F.md` | Prompts guidant la production |
| `05-web/preuve-19-approfondissement.md` | Preuve de réalisation à compléter |
| `06-CONTROLE-QUALITE-ET-SECURITE.md` | Checklist technique, accessibilité et sécurité |
| `07-MESSAGE-ANNONCE-WHATSAPP.md` | Message de communication de la séance |
| `08-DEPLOIEMENT-CPANEL.md` | Procédure de préparation au déploiement |
| `09-RAPPORT-DE-CONTROLE.md` | Résultats des vérifications déjà effectuées |
| `demonstrateur-mini-site-v2/` | Application de démonstration HTML, CSS, JavaScript, JSON et PWA |
| `SUPPORT-PROFESSIONNEL-SEANCE-19-MODULE-05-LN-IA.docx` | Support professionnel au format Word |
| `PACK-SEANCE-19-MODULE-05-LN-IA-2026-08-03.zip` | Archive de diffusion du pack |

## Lancer le démonstrateur

Le mini-site doit être servi par HTTP. Il ne faut pas ouvrir `index.html` par double-clic, car le chargement avec `fetch()` pourrait alors être bloqué.

Depuis PowerShell :

```powershell
cd .\PACK-SEANCE-19-MODULE-05\demonstrateur-mini-site-v2
python -m http.server 8080
```

Ouvrir ensuite :

```text
http://localhost:8080/
```

Dans VS Code, l’extension Live Server peut également être utilisée.

Pour arrêter le serveur Python, revenir dans le terminal et utiliser `Ctrl+C`.

### Démonstration PHP facultative

Le fichier `api.php` nécessite un serveur PHP et ne fonctionne pas avec le serveur statique Python :

```powershell
cd .\PACK-SEANCE-19-MODULE-05\demonstrateur-mini-site-v2
php -S localhost:8080
```

PHP reste une ouverture pédagogique. Il n’est pas nécessaire au fonctionnement du démonstrateur principal.

## Démonstration recommandée pendant la séance 19

Prévoir environ 55 minutes pour la partie manipulée principale :

1. Ouvrir `data/data.json` et expliquer le tableau, les objets, les clés et les valeurs.
2. Ouvrir `js/app.js` et repérer `fetch()`, `response.ok` et `response.json()`.
3. Démarrer le serveur local et afficher l’application.
4. Montrer l’état de chargement puis l’état de succès.
5. Tester les cartes et les flashcards à la souris puis au clavier.
6. Remplacer temporairement le contenu de `data.json` par `[]` pour montrer l’état vide.
7. Restaurer le JSON, puis modifier temporairement son chemin dans `app.js` pour provoquer une erreur 404.
8. Montrer le message d’erreur et le bouton permettant de réessayer.
9. Restaurer immédiatement tous les fichiers modifiés.
10. Présenter `manifest.webmanifest`, `service-worker.js` et le cache dans les outils du navigateur.
11. Activer le mode hors connexion, recharger la page et observer le comportement prévu.
12. Faire compléter la preuve de réalisation par les participants.

Les API distantes, CORS, PHP et le déploiement doivent rester des explications courtes afin de préserver le temps consacré à la manipulation JSON et `fetch()`.

## Préparation restant à faire avant la démonstration

### Organisation

- [ ] Confirmer la durée définitive de la séance : 120 minutes recommandées.
- [ ] Désigner la personne qui réalise chaque manipulation.
- [ ] Décider si `api.php` sera seulement expliqué ou réellement exécuté.
- [ ] Préparer le mini-site V1 de la séance 18 pour effectuer la comparaison.
- [ ] Distribuer ou rendre accessible le guide candidat et la preuve 19.

### Environnement du formateur

- [ ] Vérifier que Python ou Live Server démarre correctement avant l’arrivée des participants.
- [ ] Ouvrir `http://localhost:8080/` et confirmer que toutes les ressources répondent.
- [ ] Préparer les onglets `data.json`, `app.js`, `manifest.webmanifest` et `service-worker.js` dans l’éditeur.
- [ ] Ouvrir les outils de développement du navigateur : Console, Réseau et Application.
- [ ] Désactiver temporairement les extensions susceptibles de modifier ou bloquer la page.
- [ ] Conserver une copie intacte des fichiers à restaurer après les scénarios d’erreur.

### Tests à finaliser

- [ ] Contrôler la page à 320 px de largeur sans défilement horizontal indésirable.
- [ ] Inspecter le périmètre réel du service worker.
- [ ] Tester le rechargement hors connexion après une première mise en cache.
- [ ] Vérifier le manifeste et les icônes dans les outils du navigateur.
- [ ] Rejouer successivement les scénarios succès, vide, erreur 404, JSON invalide et schéma invalide.
- [ ] Confirmer le fonctionnement au clavier avec Tabulation, Entrée et Espace.
- [ ] Noter le navigateur, sa version, le nom du testeur et la date dans le rapport de contrôle.

### Plan de secours pour le jour de la séance

- conserver l’archive ZIP et une copie intacte du démonstrateur ;
- prévoir des captures d’écran des quatre états de l’interface ;
- garder une version valide de `data.json` prête à être restaurée ;
- si le service worker conserve une ancienne version, vider les données du site ou utiliser une fenêtre privée ;
- si le réseau est indisponible, poursuivre avec le serveur local : le cœur de la séance ne dépend d’aucune API distante.

## Statut du projet

**Statut général : prêt pour validation humaine.**

Les contrôles déterministes ont réussi : syntaxe JavaScript et PHP, validité du JSON et du manifeste, présence des ressources PWA, intégrité de l’archive et absence de secret détecté dans les fichiers textuels.

Restent à confirmer manuellement avant toute démonstration ou publication :

- l’affichage à 320 px ;
- le périmètre du service worker ;
- le rechargement hors connexion ;
- la validation finale par le formateur.

Le déploiement public n’est pas autorisé à ce stade. Le guide cPanel prépare l’opération, mais aucune publication ne doit être effectuée sans sauvegarde, URL cible confirmée, HTTPS actif et validation humaine.

## Suite prévue

La séance 20 prolongera ce travail : personnalisation des données, contrôle responsive final, validation des icônes PWA, tests d’installation et préparation au déploiement.

## Principe LN-IA

> L’IA propose le code. Le candidat l’explique. Le navigateur le teste. L’humain valide la publication.
