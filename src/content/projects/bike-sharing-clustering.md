---
title: Bike sharing — profils de stations par clustering
summary: Regrouper les stations de vélos en libre-service européennes selon leur usage, en comparant trois algorithmes sur les mêmes graines.
order: 5
context: Challenge Fundamentals of Machine Learning — IMT Atlantique, en équipe
period: Automne 2026
role: "[À COMPLÉTER : contribution individuelle]"
status: terminé
stack:
  - Python
  - uv
  - scikit-learn
  - scikit-learn-extra
  - Jupyter
metrics:
  - value: "≈ 1,16 M"
    label: trajets dans le jeu de données
  - value: "2 932"
    label: stations
  - value: "k = 6"
    label: meilleure silhouette moyenne (≈ 0,200)
sources:
  - "Obsidian · 1 - Projets/BikeSharingAnalysis/Bike-sharing, clustering des stations et notebooks"
  - "Obsidian · 1 - Projets/BikeSharingAnalysis/FML challenge, consigne et cadrage du clustering"
---

## Problématique

À partir de données de vélos partagés en Europe, produire deux analyses non supervisées complémentaires : des profils de trajets et des profils de stations, avec analyse factorielle, clustering, évaluation et interprétation.

## Architecture

Les variables sont préparées (valeurs impossibles, asymétries, mise à l'échelle), puis explorées par ACP. Le benchmark compare KMeans, MiniBatchKMeans et KMedoids (`scikit-learn-extra`) avec les mêmes graines, pour isoler l'effet de l'initialisation.

## Vérification et résultats

KMeans avec k = 6 obtient la meilleure silhouette moyenne, environ 0,200. Ce score reste bas : les groupes se recouvrent et doivent être interprétés avec prudence. Les départs et les arrivées étant corrélés à environ 0,98, les garder tous les deux surpondérerait l'activité totale. Le texte généré par IA était interdit dans les livrables.
