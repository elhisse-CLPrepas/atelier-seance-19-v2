# Instructions participants — Atelier pratique S19

**LN-IA · Module 05 · Vendredi 27 novembre 2026 · 110 minutes**

Objectif : passer d’une V1 conservée à une copie V2 dont les données JSON sont chargées par HTTP, validées puis affichées. Vous devez pouvoir expliquer le mécanisme, provoquer une erreur et conserver une preuve reproductible. La PWA reste une préparation facultative pour S20.

Documents à garder ensemble : [prompt maître](PROMPT-MAITRE-PRODUCTION-S19.md) et [missions de l’agent](AGENT.md).

## 1. Préparer les entrées

Prévoyez votre mini-site S18 et son README, ou une copie du laboratoire S19 fourni. Dans cet atelier, le laboratoire de référence est `05-EXEMPLES-CODE/mini-site-seance-19-V2/`. Utilisez des données fictives ou explicitement autorisées. Conservez la V1 et les supports du formateur.

Créez votre dossier personnel :

```text
mon-projet-S19/
  INSTRUCTIONS-PARTICIPANTS-S19.md
  PROMPT-MAITRE-PRODUCTION-S19.md
  AGENT.md
  entrees/
    mini-site-v1/                 copie du site et de son README
  livrables/                     destination autorisée pour la V2
```

Un chemin écrit dans le prompt ne transmet pas un fichier : vérifiez que votre agent peut réellement le lire. Complétez les champs du prompt maître avant le lancement. Si vous partez du laboratoire, conservez son contrat enrichi ; si vous adaptez votre V1, définissez un contrat simple compatible avec votre affichage.

## 2. Lancer le travail avec l’agent

Ouvrez votre dossier personnel dans votre environnement habituel, puis envoyez :

> Lis `AGENT.md`, `INSTRUCTIONS-PARTICIPANTS-S19.md` et mon `PROMPT-MAITRE-PRODUCTION-S19.md` complété. Exécute le parcours 19-A à 19-F sur les fichiers réellement accessibles. Produis une copie V2 et ses documents dans la destination indiquée. Explique les modifications et consigne uniquement les essais exécutés. Commence par 19-A et poursuis les tâches autorisées ; demande seulement une information indispensable manquante.

`AGENT.md` doit être lu explicitement ; son nom ne garantit pas une lecture automatique par l’outil. Ce lancement demande une production de fichiers, puis des vérifications. Une réponse contenant seulement des blocs de code ne constitue pas la livraison.

## 3. Suivre les prompts A à F pendant l’atelier

Les missions ci-dessous reprennent les [prompts actuels S19](https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/supports/prompts-S19.md). Le prompt maître fournit les formulations à envoyer séparément si vous souhaitez travailler étape par étape.

| Temps | Prompt et travail du participant | Production attendue | Contrôle à réaliser |
| --- | --- | --- | --- |
| 0–10 min | **19-A — Lire et expliquer.** Repérer HTML, CSS, JS, JSON et README ; retrouver un contenu répétitif. | Carte des fichiers et chaîne URL → requête → réponse → JSON → validation → DOM. | Montrer le fichier de données et l’élément correspondant dans la page. |
| 10–30 min | **19-B — Structurer.** Expliquer tableau, objet, clé, valeur et types ; choisir le contrat. | Contrat écrit et petit jeu de données adapté. | Distinguer syntaxe JSON correcte et données conformes au contrat. |
| 30–45 min | **19-B — Valider.** Corriger une erreur de syntaxe puis une erreur de champ dans une copie. | JSON corrigé et explication des écarts. | Un champ invalide est refusé avant affichage. |
| 45–65 min | **19-C — Observer le chargement.** Servir la V2 en HTTP et inspecter Réseau et Console ; changer un titre dans la copie. | Chargement commenté et titre modifié visible. | Retrouver URL, statut HTTP, réponse JSON et carte concernée. |
| 65–80 min | **19-D — Tester les scénarios.** Prédire puis jouer les sept cas et revenir au succès. | Protocole et observations datées. | Observer les quatre états, l’erreur expliquée, la disparition des anciennes cartes et la reprise. |
| 80–95 min | **19-E — Auditer et comparer.** Examiner textes, liens, boutons, filtres et flashcards ; essayer le clavier. | Rapport conforme/écart/non testé avec chemins. | Chaque conclusion a une preuve ou une limite ; reformuler JSON/API/CORS/PHP et les rôles PWA. |
| 95–110 min | **19-F — Documenter et reprendre.** Rouvrir les fichiers et faire rejouer un essai au binôme. | README, preuve S19, index et relais S20. | Un tiers retrouve les fichiers et reproduit un essai. |

L’audit E est réalisé sans modification. Les corrections décidées ensuite sont tracées et suivies d’un nouvel essai avant la remise F.

## 4. Ouvrir la V2 correctement

Dans le terminal, placez-vous dans le dossier de la **V2 produite**, celui qui contient `index.html`. Si Python est déjà disponible et que ce serveur local est autorisé :

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Ouvrez `http://127.0.0.1:8080/`, puis `http://127.0.0.1:8080/data/projets.json`. Ouvrez les outils de développement, onglets Réseau et Console, et rechargez la page. Arrêtez votre serveur avec `Ctrl+C` à la fin. Si le port est occupé, identifiez votre serveur existant ou choisissez un autre port et notez-le ; n’arrêtez pas un processus inconnu.

L’ouverture `file://` peut bloquer `fetch()` : elle ne remplace pas l’essai HTTP. Le support portable de l’atelier peut utiliser des données intégrées et des simulations ; distinguez-les des requêtes réellement observées. Sans serveur disponible, conservez le protocole et marquez l’essai HTTP « Non exécuté ». Aucune installation n’est prévue.

## 5. Relever les sept scénarios

| Scénario | Résultat attendu |
| --- | --- |
| Succès | Chargement visible, données validées, cartes affichées. |
| Tableau vide `[]` | Message « aucune donnée » et aucune ancienne carte. |
| Chemin absent | Statut HTTP 404 réellement observé si testé par requête ; message d’erreur et possibilité de réessayer. |
| JSON invalide | Erreur de parsing expliquée, aucune donnée partiellement affichée. |
| Réponse non-tableau | Rejet de la structure avant affichage. |
| Schéma invalide | Champ absent, mauvais type ou identifiant dupliqué détecté. |
| Lien dangereux | Protocole `javascript:` refusé ; aucune exécution du lien. |

Après chaque erreur, rechargez les données valides et vérifiez le retour au succès. Utilisez les scénarios du laboratoire ou des fichiers de test séparés ; ne détériorez pas les originaux. Pour voir le chargement, utilisez au besoin le ralentissement réseau du navigateur et notez ce réglage. Un indicateur « hors connexion » ne prouve pas qu’un site fonctionne hors connexion.

Pour chaque essai, notez : date, auteur, navigateur, URL, action, attendu, observé, statut (`Réussi`, `Échec`, `Non exécuté`), preuve et correction ou suite. Testez les flashcards avec Tab, Entrée et Espace ; relevez le focus visible et l’ouverture/fermeture de la réponse.

## 6. Conserver les livrables et la décision humaine

Pour observer une application installable distincte du laboratoire : [exemple PWA sur cPanel](https://clprepas.com/atelier-seance-19-V2/). Sa source Vite/Bootstrap se trouve dans le dépôt local `atelier-seance-19-v2/`. La préparation technique du formateur et son installation npm sont séparées du parcours commun sans installation. Utilisez la version construite en HTTP/HTTPS pour les essais de cache ; le mode développement Vite ne crée pas de service worker.

La V2 contient HTML/CSS/JS, `data/projets.json`, les ressources nécessaires, `README.md`, `CONTRAT-DONNEES.md`, `SOURCES.md`, `CONTROLE.md` et `AUDIT-S19.md`. Le dossier de livraison contient aussi `JOURNAL-A-F.md` et `06-PORTFOLIO/` avec `preuve-S19.md`, `index-portfolio.md` et `relais-S20.md`.

Conservez les trois documents de travail dans `02-PROMPTS/S19/` de votre dossier Challenge, la production dans `04-WEB/livrables-S19/` et les preuves dans `06-PORTFOLIO/`. Copiez les éléments utiles sans écraser les versions antérieures. Aucun ZIP n’est obligatoire pour ce parcours.

Relisez les faits et les sources. Le binôme consigne ses propres observations ; le pilote conserve la décision finale. Le statut maximal proposé par l’agent est **PRÊT POUR VALIDATION HUMAINE**, uniquement si les critères techniques sont satisfaits. Sinon, le dossier reste **À COMPLÉTER**. Les composants PWA, le cache, HTTPS et l’installation éventuelle restent des points de reprise S20, sans activation pendant ce travail.
