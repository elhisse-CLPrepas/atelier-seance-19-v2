# PACK LN-IA — Séance 19 du Module 05

> **Archive pédagogique d’août 2026.** L’édition actuelle du 27 novembre 2026 dure 110 minutes. Pour le démonstrateur Vite/Bootstrap, le SEO et le versionnement Git, suivre le [README actif](../README.md). Les indications historiques ci-dessous sont conservées comme source.

## Statut

PRÊT POUR VALIDATION HUMAINE

## Séance

- Challenge 100 Jours — Formation IA pratique
- Module 05 — De la page web à la mini-application déployée
- Semaine 10 — Séance 19
- Lundi 3 août 2026
- Durée recommandée : 120 minutes

## Finalité

Transformer le mini-site V1 de la Séance 18 en mini-site V2 piloté par les données puis préparer son évolution vers une PWA statique.

## Ordre d’utilisation

1. Lire `01-CADRAGE-ET-DECISIONS.md`.
2. Préparer la séance avec `02-GUIDE-FORMATEUR.md`.
3. Remettre `03-GUIDE-CANDIDAT.md` aux participants.
4. Exécuter les prompts de `04-PROMPTS-19-A-A-19-F.md` dans l’ordre.
5. Lancer le démonstrateur depuis un serveur local.
6. Compléter `05-web/preuve-19-approfondissement.md`.
7. Contrôler la production avec `06-CONTROLE-QUALITE-ET-SECURITE.md`.
8. Préparer une éventuelle publication avec `08-DEPLOIEMENT-CPANEL.md`.
9. Lire le résultat des vérifications dans `09-RAPPORT-DE-CONTROLE.md`.

## Lancer le démonstrateur

`fetch()` ne doit pas être testé par double-clic sur `index.html`.

Depuis le dossier `demonstrateur-mini-site-v2` :

```bash
python -m http.server 8080
```

Puis ouvrir :

```text
http://localhost:8080/
```

Dans VS Code, l’extension Live Server peut être utilisée à la place.

## Limite de publication

Le pack prépare un déploiement public. Il ne publie aucun fichier et ne modifie aucun hébergement. Toute mise en ligne exige une validation humaine.
