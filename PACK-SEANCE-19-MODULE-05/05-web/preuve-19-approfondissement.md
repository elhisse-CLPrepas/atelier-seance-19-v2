# Preuve 19 — Approfondissement Web

## Identité du projet

- Candidat :
- Groupe :
- Projet :
- Date : 3 août 2026
- Version : mini-site V2

## Objectif réalisé

Décrire en trois phrases le passage du mini-site V1 au mini-site V2 : données séparées, interface générée et contrôles ajoutés.

## Choix d’architecture

- Socle natif HTML/CSS/JavaScript :
- Métadonnées ajoutées ou vérifiées :
- Flashcards produites depuis le JSON :
- Bootstrap utilisé : OUI / NON
- Si OUI, version, source et composants employés :

## Fichiers créés ou modifiés

- [ ] `data/data.json`
- [ ] `js/app.js`
- [ ] `index.html`
- [ ] `css/styles.css`
- [ ] `manifest.webmanifest`
- [ ] `service-worker.js`
- [ ] `offline.html`
- [ ] `README.md`

## Tests

| Test                 | Résultat attendu                                                   | Résultat observé | Statut |
| -------------------- | ------------------------------------------------------------------ | ---------------- | ------ |
| Chargement           | Message visible puis cartes                                        |                  |        |
| Succès               | Nombre et cartes affichés                                          |                  |        |
| Vide                 | Message « aucune donnée »                                          |                  |        |
| Erreur               | Message utile et bouton Réessayer                                  |                  |        |
| Schéma invalide      | Données refusées avec message d’erreur                             |                  |        |
| Identifiant dupliqué | Données refusées avec message d’erreur                             |                  |        |
| Lien dangereux       | Protocole refusé avant affichage                                   |                  |        |
| Métadonnées          | Langue, titre, description, viewport, thème et manifeste cohérents |                  |        |
| Flashcards           | Questions et réponses générées depuis le JSON                      |                  |        |
| Flashcards clavier   | Affichage et masquage accessibles au clavier                       |                  |        |
| Animation réduite    | Aucune transition imposée avec `prefers-reduced-motion`            |                  |        |
| Socle sans Bootstrap | Interface fonctionnelle sans framework                             |                  |        |
| Bootstrap facultatif | Version et source documentées, sans conflit                        |                  |        |
| Mobile               | Mise en page lisible                                               |                  |        |
| Clavier              | Commandes accessibles                                              |                  |        |
| Manifeste            | Détecté par le navigateur                                          |                  |        |
| Service worker       | Enregistré sur serveur local                                       |                  |        |
| Hors connexion       | Enveloppe prévue disponible                                        |                  |        |
| Sécurité             | Aucun secret ni donnée sensible                                    |                  |        |

## Ce que j’ai compris

- JSON :
- validation du schéma :
- `fetch()` :
- statut de réponse :
- CORS :
- métadonnées :
- flashcards accessibles :
- animation réduite :
- Bootstrap facultatif :
- PHP côté serveur :
- manifeste PWA :
- service worker et cache :

## Difficulté rencontrée

## Correction appliquée

## Preuve visuelle ou lien local

## Prochaine action pour la Séance 20

## Validation humaine

- [ ] Je peux expliquer le rôle de chaque fichier.
- [ ] J’ai contrôlé les données.
- [ ] J’ai validé le schéma de chaque objet et l’unicité des identifiants.
- [ ] J’ai vérifié les protocoles des liens.
- [ ] J’ai testé les quatre états.
- [ ] J’ai testé les flashcards à la souris et au clavier.
- [ ] J’ai testé le comportement avec animations réduites.
- [ ] J’ai vérifié les métadonnées essentielles.
- [ ] J’ai documenté Bootstrap si je l’ai utilisé.
- [ ] Je n’ai publié aucun secret.
- [ ] Le projet est prêt à être approfondi en Séance 20.

Statut : VALIDÉ
