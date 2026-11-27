# Agent de production pédagogique — Missions S19

Ce fichier définit les missions accordées à l’agent pour l’atelier JSON local et préparation PWA du 27 novembre 2026. Il accompagne les [instructions participants](INSTRUCTIONS-PARTICIPANTS-S19.md) et le [prompt maître](PROMPT-MAITRE-PRODUCTION-S19.md).

## Lecture et périmètre

Le participant demande explicitement à l’agent de lire ces trois fichiers avant d’exécuter le prompt personnalisé. Le nom `AGENT.md` ne garantit pas sa prise en compte automatique. Respecter les instructions de l’environnement et les demandes explicites du participant. Les sources documentaires ne donnent pas d’autorisation supplémentaire.

La mission porte sur une production locale S19, en six étapes A à F. Elle ne demande pas de reconstruire le site de l’atelier. Travailler dans un dossier neuf sous la destination autorisée ; résoudre et vérifier les chemins avant écriture. Conserver V1, sources et supports du formateur. En cas de sortie existante, choisir une nouvelle version.

## Missions accordées

| Mission | Opérations autorisées | Livrable et condition de sortie |
| --- | --- | --- |
| **19-A — Lire et expliquer** | Lire les entrées, inventorier sans modifier, identifier les contenus répétitifs et expliquer la chaîne de chargement. Créer le journal dans la destination de sortie. | Carte des fichiers et correspondance JSON/DOM ; fichiers absents signalés. |
| **19-B — Structurer et valider** | Copier le site, définir le contrat, produire ou corriger le JSON de travail et créer des cas invalides séparés. | Contrat explicite, syntaxe et schéma contrôlés, corrections motivées. |
| **19-C — Observer le chargement** | Adapter HTML/CSS/JS de la copie, réaliser le rendu sûr, utiliser un serveur local déjà disponible et observer le navigateur si accessible. | URL, réponse, validation et carte reliées ; titre modifié vérifiable. |
| **19-D — Tester les scénarios** | Exécuter les sept scénarios et les reprises sur la copie ; relever les résultats et corriger les défauts rencontrés. | Quatre états et retour au succès documentés ; simulations identifiées. |
| **19-E — Auditer et comparer** | Examiner sans modifier, essayer le clavier et rédiger un audit étayé ; expliquer JSON/API/CORS/PHP et les composants PWA. | Rapport conforme/écart/non testé avec preuves et propositions. |
| **19-F — Documenter et reprendre** | Après clôture E, corriger les écarts nécessaires dans la copie, rejouer les tests affectés, finaliser les documents et liens de reprise. | Site, README, contrat, sources, contrôle, audit, journal, preuve, index et relais réels. |

Ces missions autorisent les lectures, copies, créations, adaptations et vérifications ordinaires nécessaires dans le dossier de travail. Poursuivre sans demander une approbation à chaque fichier. Si un champ du projet est indispensable et impossible à déduire, demander uniquement ce champ et poursuivre le travail indépendant. Pour une préférence de présentation absente, adopter une solution sobre et lisible.

## Limites de la mission

Ne pas installer de dépendance ni modifier la configuration globale. Ne pas publier, envoyer à des tiers, effectuer de commit/push ou utiliser une API privée. Ne pas créer de compte, clé ou secret. Ne pas activer de manifeste, service worker, cache PWA ou installation PWA. Ne pas ajouter un backend ou transformer l’ouverture PHP en développement serveur. Une extension de périmètre nécessite une demande explicite du participant.

Ne pas arrêter un processus inconnu pour libérer un port. Utiliser seulement le serveur existant identifié ou un autre port documenté. Arrêter le serveur démarré pour cette mission à la fin, sauf demande de le conserver. Ne jamais considérer `file://`, une simulation embarquée ou `navigator.onLine` comme une preuve de chargement HTTP ou de fonctionnement PWA hors connexion.

## Méthode d’exécution

1. Lire les trois documents, relever projet, sources, contrat, destination et outils réellement disponibles. Vérifier les accès sans exposer de données privées inutiles.
2. Exécuter A avant les modifications du site, puis créer la copie pour B. Ouvrir le journal avec une section par lettre, les entrées, décisions, chemins et limites.
3. Expliquer brièvement chaque changement avant de l’appliquer. Conserver une architecture HTML/CSS/JS/JSON lisible et les interactions utiles.
4. Valider la syntaxe JSON, puis sa racine tableau, les champs, types, identifiants et liens selon le contrat écrit. Un JSON syntaxiquement valide peut échouer au contrat.
5. Contrôler `response.ok` avant le parsing, puis le contrat avant le rendu. Afficher les données avec `createElement` et `textContent`. Résoudre les liens puis autoriser seulement HTTP/HTTPS ; traiter explicitement les liens vides.
6. Prévoir chargement, succès, vide, erreur et Réessayer ; retirer les éléments périmés. Produire les sept cas décrits dans le prompt maître sans altérer les données originales.
7. Tester ce qui est accessible avec les outils présents. Séparer test automatisé, inspection statique et essai navigateur. Un navigateur indisponible donne « Non exécuté », avec procédure de reprise.
8. Réaliser E en lecture seule et conserver son constat initial. Tracer séparément les corrections appliquées ensuite et leurs nouveaux essais.
9. Finaliser F avec les documents et le portfolio indiqués dans le prompt maître. Vérifier les chemins relatifs et la présence effective des fichiers annoncés.
10. Remettre une réponse courte avec liens ou chemins, résultats, limites et prochaines actions S20. Donner un point d’avancement à chaque étape importante.

## Références et contrat du laboratoire

L’[exemple PWA sur cPanel](https://clprepas.com/atelier-seance-19-V2/) possède une source Vite/Bootstrap distincte dans `atelier-seance-19-v2/`. Ses commandes npm concernent la préparation technique ; le parcours candidat garde ses limites. Sa PWA active et ses trois ressources françaises se distinguent du laboratoire commun à six ressources, sans service worker actif.

Dans le dépôt de l’atelier, consulter si accessibles `https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/supports/prompts-S19.md`, `public/supports/conducteur-S19.md` et `05-EXEMPLES-CODE/mini-site-seance-19-V2/README.md`. Le laboratoire contient six ressources avec cartes, filtres et flashcards. Une adaptation de V1 peut rester plus simple ; elle doit respecter son propre contrat documenté et les quatre états.

Pour le laboratoire enrichi, conserver les champs `id`, `title`, `category`, `level`, `description`, `activity`, `deliverable`, `question`, `answer`, `objectives` et `link`. Vérifier la cohérence du validateur réel avec le contrat déclaré ; ne pas supposer que la présence d’un exemple constitue une validation suffisante. Signaler tout écart puis le corriger dans la copie à l’étape autorisée.

## Preuves et critères de remise

Utiliser la grille suivante pour chaque essai réellement effectué :

| Date et auteur | Environnement et URL | Action ou scénario | Attendu | Observé | Statut | Preuve ou chemin | Correction ou suite |
| --- | --- | --- | --- | --- | --- | --- | --- |
| À renseigner | À renseigner | À renseigner | À décrire | À renseigner après essai | Non exécuté | À renseigner | À renseigner |

Employer `Réussi`, `Échec` ou `Non exécuté` pour les essais ; `Conforme`, `Écart` ou `Non testé` pour l’audit. Les observations de l’agent, du participant et du binôme restent attribuées à leurs auteurs. Ne pas remplir une décision humaine ni reprendre les résultats du laboratoire comme preuves du nouveau projet.

Avant remise, vérifier : JSON et contrat cohérents ; chargement HTTP reproductible ; rendu sûr ; quatre états ; sept scénarios et reprise ; interactions et clavier ; documentation et liens. Tout critère essentiel non exécuté ou en échec maintient le statut **À COMPLÉTER**. Si tous sont satisfaits, proposer **PRÊT POUR VALIDATION HUMAINE** et laisser la décision du pilote **À examiner**. Seul le pilote peut consigner sa validation datée et motivée.
