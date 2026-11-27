---
title: IA locale sur Apple Silicon — réparer les appels d'outils
summary: Diagnostiquer pourquoi un modèle de code local s'arrêtait dès qu'il devait appeler un outil, et le corriger sans dépendre d'une API externe.
order: 7
context: Expérimentation personnelle — LLM locaux sur Mac
period: Octobre 2026
role: Diagnostic et configuration
status: terminé
stack:
  - MLX / mlx-lm
  - Qwen3 Coder Next
  - OpenCode
  - macOS LaunchAgent
metrics:
  - value: "40B A3B"
    label: modèle MoE servi localement (MLX, MXFP4)
  - value: "2"
    label: causes identifiées (parseur d'outils, routage)
sources:
  - "Obsidian · 3 - Ressources/IA et modèles locaux/OpenCode et Qwen3 Coder Next sur MLX"
  - "Obsidian · 3 - Ressources/IA et modèles locaux/Modèles open-weight de codage local sur Apple Silicon"
---

## Problématique

Le modèle Qwen3 Coder Next REAP 40B A3B, servi en MLX MXFP4, s'arrêtait pendant les requêtes de l'agent de code OpenCode, en particulier quand il devait appeler des outils, malgré la mise à jour de mlx-lm en 0.32.0.

## Diagnostic

Le diagnostic a reproduit un décalage de format : la configuration du tokenizer déclarait un parseur `json_tools`, qui attend du JSON brut, alors que le modèle émet ses appels d'outils au format XML de Qwen. Un second problème de routage contournait ensuite le correctif, en rechargeant l'ancienne configuration.

## Correction et vérification

Un overlay local réutilise les poids du cache par liens symboliques, avec un tokenizer réglé sur `qwen3_coder`, chargé par un LaunchAgent. L'identifiant de modèle côté OpenCode pointe vers cet overlay, et le délai entre segments est désactivé (`chunkTimeout: false`), car le serveur peut attendre la fin d'un bloc d'appel d'outil avant d'émettre le segment suivant. Un relais local écoute sur le port 8080 et le serveur MLX sur le 8081. Le correctif a été validé par des requêtes en streaming et sans streaming.
