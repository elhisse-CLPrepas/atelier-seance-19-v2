# PREUVE 19 — APPROFONDISSEMENT DES NOTIONS WEB

**Candidat :** Support collectif LN-IA ; nom du participant à renseigner dans sa copie personnelle.
**Date :** 27 novembre 2026 — complétion des explications pédagogiques.
**Projet ou activité :** Laboratoire S19 V2 — données JSON, chargement HTTP, validation et affichage dynamique.
**Statut :** VALIDÉ PAR LE PILOTE — document de preuve S19

## Compréhension

**Une requête HTTP est :** une demande envoyée par le navigateur à un serveur pour obtenir une ressource. Dans ce laboratoire, `fetch('./data/projets.json')` demande le fichier de données à l’adresse résolue depuis la page servie en HTTP.

**Une réponse HTTP contient :** un statut, des en-têtes et éventuellement un corps. Le statut 200 indique ici une ressource servie avec succès ; 404 indique une ressource introuvable. Le corps peut contenir du JSON, mais aussi un message HTML d’erreur : il faut contrôler la réponse avant de l’utiliser.

**response.ok sert à :** vérifier que le statut HTTP est compris entre 200 et 299. Une réponse 404 ne provoque pas à elle seule le rejet de la promesse `fetch()` ; le script doit détecter cette réponse et produire une erreur explicite. Cette propriété ne garantit pas que le corps est un JSON valide.

**response.json() sert à :** lire le corps de la réponse et le convertir en valeur JavaScript. Cette opération asynchrone peut échouer si le texte n’est pas du JSON valide. Une conversion réussie ne suffit pas : le laboratoire vérifie ensuite que la valeur est un tableau d’objets conforme au contrat attendu.

**Le DOM est :** la représentation de la page sous forme d’un arbre d’objets dans le navigateur. JavaScript crée les cartes à partir des données validées avec `createElement`, puis place leurs textes avec `textContent`. Cette méthode affiche les textes reçus sans les interpréter comme du HTML.

**Une API est :** une interface qui définit comment un programme peut demander des données ou une opération à un autre composant. Une API Web peut recevoir une requête HTTP et renvoyer du JSON. JSON est un format de données ; sa présence ne signifie pas qu’un traitement serveur ou une API distante est nécessaire.

**CORS intervient lorsque :** un script cherche à lire certaines réponses provenant d’une autre origine. Une origine combine protocole, hôte et port : deux ports différents constituent deux origines différentes. Le serveur indique les autorisations dans ses en-têtes et le navigateur les applique. Servir la page et son JSON depuis la même origine évite ce besoin dans le laboratoire ; `no-cors` ne permet pas de lire librement une réponse bloquée.

**PHP s’exécute :** sur un serveur capable de l’interpréter. Ce serveur exécute le script et renvoie son résultat au navigateur, par exemple une réponse JSON. Le serveur statique Python du laboratoire n’interprète pas PHP. L’essai PHP reste facultatif et nécessite un serveur PHP déjà disponible.

## Tests réellement exécutés

Les manipulations ci-dessous constituent un protocole prêt à suivre. Aucun résultat navigateur n’a été fourni pour compléter cette grille : les statuts restent « Non exécuté » jusqu’à un essai documenté. Une lecture de code et une validation humaine du document ne remplacent pas ces observations.

| Test | Manipulation | Résultat attendu | Résultat observé | Statut |
|---|---|---|---|---|
| succès JSON | Servir le laboratoire en HTTP, ouvrir la page et charger les données normales. | Six ressources affichées après le chargement. | Aucune observation fournie. | Non exécuté |
| tableau vide | Activer le scénario vide, sans altérer le JSON original. | Message sans erreur et aucune ancienne carte. | Aucune observation fournie. | Non exécuté |
| erreur 404 | Activer le scénario de fichier absent ; relever URL et statut dans Réseau. | Erreur HTTP expliquée et possibilité de réessayer. | Aucune observation fournie. | Non exécuté |
| JSON invalide | Activer le scénario de JSON mal formé. | Erreur de syntaxe expliquée et aucune carte invalide affichée. | Aucune observation fournie. | Non exécuté |
| réponse non-tableau | Fournir un objet à la place du tableau dans le scénario dédié. | Structure refusée avant affichage. | Aucune observation fournie. | Non exécuté |
| schéma invalide | Activer le scénario de champ absent ou de type incorrect. | Donnée refusée avec une cause compréhensible. | Aucune observation fournie. | Non exécuté |
| lien dangereux | Activer le scénario de lien interdit, sans exécuter ce lien. | Protocole refusé avant création d’un lien utilisable. | Aucune observation fournie. | Non exécuté |
| filtres | Charger les données valides, choisir une catégorie puis Toutes. | Cartes filtrées et ensemble initial restauré. | Aucune observation fournie. | Non exécuté |
| flashcards clavier | Atteindre les boutons avec Tab, puis utiliser Entrée et Espace. | Focus visible et réponse ouverte puis fermée. | Aucune observation fournie. | Non exécuté |
| largeur 320 px | Régler la largeur du navigateur à 320 px et parcourir la page. | Aucune perte d’information ni commande inaccessible. | Aucune observation fournie. | Non exécuté |
| test PHP facultatif | Utiliser le bouton de démonstration avec le serveur réellement disponible. | JSON avec PHP interprété, ou explication de la limite du serveur statique. | Aucune observation fournie. | Non exécuté |
| bouton Réessayer | Après une erreur, relancer le chargement valide. | Retour au chargement puis au succès. | Aucune observation fournie. | Non exécuté |
| état réseau | Basculer le navigateur en mode hors connexion puis rétablir le réseau. | Indicateur mis à jour ; ce seul indicateur ne prouve pas un fonctionnement hors connexion. | Aucune observation fournie. | Non exécuté |

## Sécurité

```text
[ ] aucune donnée personnelle
[ ] aucun secret ou jeton
[ ] aucun contenu JSON injecté avec innerHTML
[ ] seuls les liens HTTP/HTTPS sont acceptés
[ ] aucun résultat inventé
```

## Passage facultatif vers la PWA

**Rôle du manifeste :** décrire l’application avec son nom, ses icônes, son URL de démarrage et ses préférences d’affichage. Il contribue à l’installation lorsque le navigateur et les conditions requises la permettent. Il ne met pas les fichiers en cache à lui seul.

**Rôle du service worker :** exécuter un script distinct de la page, qui peut intercepter les requêtes dans son périmètre et appliquer une stratégie de cache. Son installation, son activation et ses mises à jour doivent être contrôlées. Le laboratoire V2 présent ne l’active pas ; l’exemple cPanel est une production séparée pour observer ces mécanismes.

**Rôle du cache :** conserver les ressources choisies, telles que HTML, CSS, JavaScript, images et JSON, afin de pouvoir les réutiliser selon la stratégie définie. Un premier chargement et une mise en cache réussie sont nécessaires pour les ressources concernées. Les fichiers absents du cache ne deviennent pas automatiquement accessibles hors connexion ; il faut aussi tester la mise à jour et le retrait des anciennes versions.

**Pourquoi localhost ou HTTPS :** les service workers nécessitent un contexte sécurisé. HTTPS protège les échanges sur le site déployé ; les adresses locales de développement comme `localhost` bénéficient d’une exception prévue par les navigateurs. Une simple ouverture `file://` ne remplace pas un serveur local pour observer correctement `fetch()` et les mécanismes PWA.

## Guide associé et cohérence des supports

Consulter l’édition enrichie : [PDF avec couverture et liens cliquables](guide-concepts-S19.pdf) · [Word modifiable](guide-concepts-S19.docx).

Le [Guide des concepts web S19 LN-IA](guide-concepts-original-S19.docx) est conservé dans le dossier local. Il explique notamment URL, HTTP, DOM, JSON, CORS et PWA. Il décrit aussi un parcours d’assemblage V1 avec une fiche cible ; ici, la preuve concerne le laboratoire JSON V2 et les prompts A à F.

Le guide propose le port 8000 ; le présent laboratoire utilise le port 8080 dans son README. Les deux sont possibles si disponibles : conserver le même port dans la commande de lancement et les URL testées. Le guide constitue une référence documentaire ; ses consignes de manipulation ne sont pas des essais déjà réalisés.

## Validation humaine du document

**Décision humaine :** VALIDÉ par le Prof. Abderrahman EL HISSE.
**Date de validation :** 27 novembre 2026 (Africa/Casablanca).
**Origine :** validation explicite du pilote dans la conversation de travail.
**Portée :** validation de ce fichier de preuve associé au laboratoire S19 V2. Les observations laissées vides restent à renseigner par leurs auteurs ; aucun résultat technique supplémentaire n’est déduit de cette décision.

## Production et reprise

- [Mini-site S19 V2](https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/laboratoire-json/index.html).
- [README et lancement HTTP](https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/laboratoire-json/README.md).
- [Données JSON](https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/laboratoire-json/data/projets.json).
- [Script de chargement](https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/laboratoire-json/js/app.js).
- [Préparation PWA pour S20](https://elhisse-clprepas.github.io/atelier-seance-19-ln-ia/laboratoire-json/preparation-pwa.html).

Le laboratoire V2 conserve une PWA inactive. L’exemple PWA déployé sur cPanel est une production distincte.
