# Démonstrateur mini-site V2 — Séance 19

> **Démonstrateur historique conservé.** La version active Vite/Bootstrap et sa procédure de déploiement sont décrites dans le [README du dépôt](../../README.md). Ce sous-dossier conserve son fonctionnement antérieur pour comparaison.

## Objectif

Montrer le chargement et la validation d’un fichier JSON local avec `fetch()`, la génération dynamique de cartes et de flashcards, la gestion des quatre états et la préparation PWA.

Le démonstrateur utilise un socle HTML, CSS et JavaScript natifs. Les métadonnées essentielles sont présentes dans `index.html`. Les flashcards sont alimentées par les champs `question` et `reponse` du JSON, utilisables au clavier et compatibles avec la préférence `prefers-reduced-motion`.

## Lancement

Utiliser un serveur local :

```bash
python -m http.server 8080
```

Ouvrir `http://localhost:8080/`.

## Identité visuelle S20-M5

L’icône PWA et la couverture utilisent la carte `S20-M5`, qui matérialise le passage de la Séance 19 vers l’atelier pratique de la Séance 20. La couverture locale est référencée dans les métadonnées Open Graph. Avant une publication publique, remplacer son chemin relatif par son URL HTTPS absolue dans `og:image` et `twitter:image`.

## Scénarios de test

1. Succès : conserver le fichier tel quel.
2. Vide : remplacer temporairement son contenu par `[]`.
3. Erreur 404 : remplacer temporairement `data.json` par `data-manquant.json` dans `app.js`.
4. JSON invalide : retirer temporairement un guillemet puis restaurer le fichier.
5. Schéma invalide : supprimer temporairement un champ `question` ou dupliquer un `id`, puis restaurer le fichier.
6. Lien interdit : placer temporairement un protocole non autorisé dans `lien` et vérifier le refus des données.
7. Flashcards : afficher et masquer chaque réponse avec la souris puis avec le clavier.
8. Animation réduite : activer la préférence de réduction des animations et vérifier l’absence de transition.
9. Hors connexion : charger une première fois, activer le mode hors connexion dans les outils du navigateur puis recharger.

## Bootstrap facultatif

Bootstrap n’est pas requis par le démonstrateur : le socle natif doit rester fonctionnel seul. Pour une expérimentation comparative, utiliser une version précise provenant de la documentation officielle ou une copie locale. Documenter la version, la source et les composants employés. Pour une PWA réellement utilisable hors connexion, préférer une copie locale validée aux fichiers chargés depuis un CDN.

## PHP facultatif

`api.php` illustre une réponse JSON produite côté serveur. Il ne fonctionne pas avec le serveur statique de Python. Utiliser un serveur PHP ou un hébergement compatible.

## Publication

Aucun déploiement automatique. Vérifier les chemins, HTTPS, les icônes PNG, les métadonnées, le cache, le schéma des données, les flashcards et l’accessibilité avant publication.

Statut : PRÊT POUR VALIDATION HUMAINE.
