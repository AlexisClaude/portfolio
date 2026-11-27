---
title: Agents IA juridiques — Score & Secure Paiement
summary: Une preuve de concept d'aide au juriste pour l'analyse de contrats et la veille réglementaire, où chaque affirmation renvoie à sa preuve ou laisse place à une abstention.
order: 2
context: Projet IMT Atlantique pour SSP, établissement de paiement régulé par l'ACPR
period: Automne 2026 → mars 2027
role: "Pôle C (équipe de trois) : veille réglementaire, vérificateur et synthèse, interface Streamlit, Docker et CI, suivi du coût et de l'énergie"
status: en cours
stack:
  - Python
  - Pydantic AI
  - Docling
  - PostgreSQL + pgvector
  - BGE-M3 / Qwen3-Embedding
  - MiniCheck
  - Streamlit
  - Docker Compose
  - vLLM / Ollama
  - CodeCarbon
metrics:
  - value: "6"
    label: étapes fixes, de la lecture à la note
  - value: "4"
    label: verrous avant le juriste
  - value: "≈ 150"
    label: affirmations prévues dans le jeu d'or, dont un tiers de pièges
  - value: "100 % local"
    label: contrats sous NDA traités sans API externe
sources:
  - "Obsidian · 1 - Projets/Agents IA juridiques SSP/Agents IA juridiques SSP — dossier projet"
  - "Obsidian · Architecture technique, preuves et confidentialité — Agents IA juridiques SSP"
  - "Obsidian · Évaluation et fiabilité — Agents IA juridiques SSP"
  - "Obsidian · Pilotage et calendrier — Agents IA juridiques SSP"
---

## Problématique

SSP souhaite réduire le temps passé à lire des contrats et à suivre les publications réglementaires. La cible est un outil d'aide au juriste, pas un système qui rend un avis : le principe de cadrage est « pas 100 % sûr, mais 100 % vérifiable ». Si les éléments de preuve manquent ou ne soutiennent pas la conclusion, le système doit s'abstenir.

## Architecture

L'équipe a retenu un workflow déterministe plutôt que des agents autonomes : les étapes sont fixes, et le modèle n'est autonome qu'à l'intérieur d'une étape, jamais sur l'enchaînement. La chaîne lit le document (Docling), le découpe par article puis par alinéa en conservant les positions exactes, retrouve les passages utiles par une recherche hybride, puis les analyse avec un modèle open-weights exécuté en local. Un vérificateur écrit en code contrôle chaque affirmation avant qu'elle n'atteigne le juriste. La veille réglementaire est un pipeline séparé, centré d'abord sur EUR-Lex et Légifrance.

Quatre verrous encadrent la sortie : sortie structurée, citation exacte vérifiée en code, soutien de l'affirmation par un petit modèle local, et abstention calibrée. Les contrats sous NDA ne quittent jamais la machine : réseau isolé, télémétrie coupée, stockage chiffré.

## Vérification

L'évaluation est prévue sur six niveaux, de la lecture aux ressources consommées : délimitation des articles, rappel@k, MRR et NDCG pour la recherche, précision, rappel et F1 par famille de clauses, matrice de confusion face au playbook, courbe risque-couverture pour les citations, puis latence, mémoire GPU et énergie. Le vérificateur n'est jamais cru par défaut : il sera validé sur des cas pièges annotés par des humains. Une ablation comparera le workflow à un appel unique, à modèle et données identiques.

## État et limites

La pile a été retenue le 19 novembre 2026 ; ce sont des décisions d'équipe à valider, pas un état d'implémentation. Résultats chiffrés : [À COMPLÉTER] — aucun seuil ni score n'est encore établi. Les données de SSP restent confidentielles et n'apparaissent pas ici.
