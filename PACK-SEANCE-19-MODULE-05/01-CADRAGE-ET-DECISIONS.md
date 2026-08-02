# Cadrage et décisions — Séance 19

## Intention clarifiée

La Séance 19 n’est pas un cours complet sur cinq technologies. C’est une séance d’approfondissement qui montre comment un projet web devient plus structuré, plus robuste et progressivement installable.

Le cœur obligatoire est :

- un fichier JSON local
- un chargement avec `fetch()`
- une génération dynamique de cartes
- quatre états visibles : chargement, succès, vide et erreur
- une explication du déploiement et de la préparation PWA

Les API distantes, CORS et PHP sont des ouvertures pédagogiques. Elles ne doivent pas détourner la séance de la production principale.

## Résultat concret attendu

À la fin de la séance, le candidat sait expliquer et montrer :

1. où se trouvent les données
2. comment JavaScript demande ces données
3. comment le navigateur reçoit et contrôle la réponse
4. comment les cartes sont générées
5. ce qui se passe si le fichier est vide ou indisponible
6. ce qu’ajoutent un manifeste et un service worker
7. pourquoi une clé API privée ne doit jamais être exposée dans le navigateur

## Décisions pédagogiques

| Sujet | Décision | Motif |
|---|---|---|
| JSON local | Obligatoire | Sépare les données de la présentation |
| `fetch()` | Obligatoire | Introduit la logique requête-réponse |
| États d’interface | Obligatoires | Rend les erreurs compréhensibles |
| API distante | Démonstration courte | CORS et disponibilité peuvent perturber l’atelier |
| PHP | Facultatif | Une PWA statique n’en dépend pas |
| PWA | Préparation guidée | La validation complète appartient à la Séance 20 |
| Déploiement | Expliqué et préparé | Aucune publication sans validation humaine |

## Correction du calendrier

Le lundi 3 août 2026 correspond bien à la Séance 19. La mention « séance 09 » est corrigée en « Séance 19 » dans le pack.

## Principe LN-IA

L’IA propose le code. Le candidat l’explique. Le navigateur le teste. L’humain valide la publication.

