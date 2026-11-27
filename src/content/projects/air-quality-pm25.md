---
title: Air Quality — prédire les PM2.5 de quatre villes africaines
summary: Un pipeline scikit-learn reproductible, suivi avec MLflow, pour prédire les particules fines à Kampala, Nairobi, Lagos et Bujumbura sans fuite entre villes.
order: 4
context: UE Data Science Toolkit — IMT Atlantique
period: Octobre → novembre 2026
role: Pipeline de modélisation, suivi d'expériences et registre de modèles
status: terminé
stack:
  - Python
  - uv
  - scikit-learn
  - XGBoost
  - MLflow
  - pytest
metrics:
  - value: "≈ 27,57"
    label: RMSE moyen, XGBoost + RFE (avant correction de la fuite)
  - value: "29,26"
    label: RMSE moyen du modèle champion (Ridge, registre MLflow)
  - value: "19"
    label: tests pytest au vert
  - value: "49"
    label: commits Conventional Commits
sources:
  - "Obsidian · 1 - Projets/Air Quality — Data Science Toolkit/Air Quality, modules 1 à 7 et historique Git"
---

## Problématique

Prédire la concentration de PM2.5 dans quatre villes africaines à partir de mesures environnementales, en garantissant qu'un modèle évalué sur une ville n'a rien vu d'elle pendant l'entraînement.

## Architecture

Le nettoyage est encapsulé dans un transformeur scikit-learn, `AirQualityCleaner`, placé dans un `Pipeline` évalué avec `GroupKFold` par ville. La sélection de variables compare RFE et SelectKBest : sur les résultats archivés, le RMSE moyen vaut environ 27,63 avec RFE, 32,84 avec SelectKBest et 3 995 avec les 66 variables sans sélection. Huit runs MLflow comparent ensuite les grilles XGBoost ; la meilleure (`max_depth=3`, `learning_rate=0.05`) atteint un RMSE moyen d'environ 27,57.

## Vérification

Ces premiers scores sont légèrement optimistes : le nettoyage et la sélection étaient calculés sur les quatre villes avant le découpage en plis. C'est la fuite que l'introduction du transformeur dans le `Pipeline` corrige. Dans le registre MLflow, la version Ridge (RMSE moyen 29,26) est promue `champion` face à une régression linéaire (1 321,24). Cette victoire tient au seul pli de Kampala, ramené d'environ 5 190 à 15,55, où deux variables quasi identiques déstabilisaient la régression linéaire.

## Résultats

Le dépôt compte 19 tests qui passent et 49 commits au format Conventional Commits, répartis sur six journées. L'analyse de Kampala, seule ville avec plus d'un an de données, montre une médiane de PM2.5 de 28,8 µg/m³ en décembre–février contre 13,5 en mars–mai.
