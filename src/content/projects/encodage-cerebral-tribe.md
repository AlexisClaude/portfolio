---
title: Encodage cérébral avec TRIBE v2
summary: Prédire l'activité IRMf de quatre sujets à partir des représentations internes d'un modèle multimodal, et prouver que le score ne vient pas d'une fuite de données.
order: 1
context: Stage de recherche (PSI) — laboratoire SIMEXP, CRIUGM, projet CNeuroMod, Montréal
period: Mai → août 2026
role: Conception et développement du pipeline things.encoding
status: terminé
stack:
  - Python
  - PyTorch
  - TRIBE v2
  - scikit-learn (RidgeCV)
  - HDF5 / h5py
  - nilearn
  - SLURM — cluster Rorqual
  - git-annex / DataLad
  - uv
metrics:
  - value: "104 007"
    label: voxels de matière grise prédits, en espace natif
  - value: "0,09 → 0,36"
    label: R² maximal selon le sujet
  - value: "4"
    label: sujets CNeuroMod (33 à 36 sessions chacun)
  - value: "5"
    label: protocoles d'évaluation comparés
sources:
  - "Obsidian · 1 - Projets/Stage SIMEXP — encodage cérébral TRIBE v2/Stage SIMEXP — dossier projet"
  - "Obsidian · Protocoles de validation croisée — things.encoding"
  - "Obsidian · Pipeline Ridge, validation croisée et tSNR"
  - "Dépôt things.encoding, commit final 2d92089 (28 août 2026)"
---

## Problématique

Les représentations internes d'un grand modèle d'IA multimodal suffisent-elles à prédire, par une simple régression linéaire, l'activité cérébrale d'une personne qui regarde une vidéo ? C'est le principe de l'encodage cérébral : plus la prédiction est bonne dans une région, plus le modèle y capture une information proche de celle que traite le cerveau. Le modèle étudié est TRIBE v2 (Meta), les stimuli sont les vidéos de la tâche THINGS, et les données viennent de quatre sujets du projet CNeuroMod.

## Architecture

Le pipeline enchaîne quatre étapes, chacune dépendant de la précédente.

1. **Extraction.** Les vidéos, encodées à cadence variable, sont converties à cadence constante avec ffmpeg. TRIBE v2 n'exposant pas ses couches internes, des _forward hooks_ capturent les 16 sous-couches (attention et feed-forward) de son encodeur.
2. **Stockage.** Les latents sont écrits dans un fichier HDF5 par sujet (12 à 13 Go), organisé par session et par run.
3. **Alignement.** Les latents sortent à 2 Hz, l'IRMf est échantillonnée toutes les 1,49 s : chaque latent est maintenu jusqu'au suivant sur la grille des TR, après un décalage hémodynamique de −5 s.
4. **Régression.** Une Ridge choisit un alpha par voxel et prédit le signal BOLD ; la qualité se lit en R² et en corrélation de Pearson.

Le passage de 1 134 parcelles à 104 007 voxels a imposé un travail d'infrastructure sur le cluster Rorqual : traitement par lots de 5 000 voxels en float32, 128 Go de mémoire, et un fichier HDF5 ouvert une seule fois au lieu de 213.

## Vérification

Un signal IRMf est fortement autocorrélé : un découpage qui coupe au milieu d'un run gonfle le score sans aucune généralisation. Le projet compare donc cinq protocoles qui ne diffèrent que par leur découpage externe : tirage de sessions entières, tirage de runs avec runs voisins écartés, partition en blocs rognés, protocole officiel CNeuroMod-THINGS propre à chaque sujet, et transfert d'un corpus à l'autre (Friends → THINGS).

Une baseline de permutation associe les latents d'un run au signal d'un autre run : un modèle sain doit alors s'effondrer. Une variante sans tampon sert de contrôle pour séparer l'effet de la taille du train de celui des runs frères. Enfin, l'équivalence des scores entre régions calculées séparément ou en une seule passe est testée (écart maximal mesuré : 2,2e-16).

## Résultats et limites

Le R² maximal varie de 0,09 à 0,36 selon le sujet. Seule la couche `encoder_layer7_ffn` a été analysée ; les autres sont déjà extraites. Restent ouverts l'écart entre la durée des runs BOLD (190 TR) et celle des vidéos, et l'élargissement de la grille d'alphas. Le laboratoire dispose d'un pipeline documenté, prêt à être étendu à d'autres couches, sujets et corpus.
