---
title: Echo — faut-il des notifications agressives ?
summary: Analyse de croissance d'une application de podcasts — funnel, rétention, LTV publicitaire et test randomisé — pour trancher une décision produit.
order: 6
context: UE Data and Digital Society — IMT Atlantique
period: Novembre 2026
role: "[À COMPLÉTER : contribution individuelle]"
status: terminé
stack:
  - Python
  - Jupyter
  - Tests A/B
  - Analyse de puissance
metrics:
  - value: "2,22 € / 1,96 €"
    label: LTV publicitaire à 52 semaines, standard / agressif
  - value: "≈ 1 480"
    label: utilisateurs par groupe (α = 5 %, puissance 80 %)
  - value: "−0,7 pt"
    label: rétention à 8 semaines, non significatif
sources:
  - "Obsidian · 1 - Projets/Echo — croissance de l’application podcast/Echo, croissance et notifications"
---

## Problématique

Une application de podcasts se rémunère par la publicité, à 0,009 € par impression. Des notifications plus agressives augmentent-elles la valeur d'un utilisateur, ou dégradent-elles la rétention ?

## Architecture

L'analyse suit le funnel d'acquisition, la rétention par cohorte, le coût d'acquisition et la LTV publicitaire, puis exploite un test randomisé entre notifications standard et agressives. Le dimensionnement repose sur environ 1 480 utilisateurs par groupe, avec α = 5 % et une puissance de 80 %.

## Vérification et résultats

À 8 semaines, la différence de rétention (−0,7 point) n'est pas significative ; à 15 semaines, le gain d'impressions (+1,3 %) ne l'est pas non plus, tandis que la rétention et le temps d'écoute baissent. La LTV publicitaire à 52 semaines est estimée à environ 2,22 € pour le groupe standard contre 1,96 € pour le groupe agressif, soit un revenu projeté inférieur d'environ 3,2 k€. Recommandation : arrêter les notifications agressives.
