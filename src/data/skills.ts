/**
 * Cartographie des compétences, par domaine. Chaque entrée indique son niveau de preuve
 * et où elle a été exercée (coffre Obsidian ou CV) — pas de pourcentage arbitraire.
 */

export type Evidence = "pratique" | "conception" | "formation";

export interface Skill {
  readonly name: string;
  readonly evidence: Evidence;
  readonly where: string;
}

export interface SkillDomain {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly Skill[];
}

export const evidenceLabels: Record<Evidence, string> = {
  pratique: "Pratiqué en projet ou en entreprise",
  conception: "Retenu en conception (projet en cours)",
  formation: "Vu en cours ou en certification",
};

export const skillDomains: readonly SkillDomain[] = [
  {
    id: "ia",
    title: "IA & agents",
    skills: [
      { name: "RAG — LangChain, base vectorielle", evidence: "pratique", where: "Safran" },
      { name: "LLM locaux — MLX, Ollama", evidence: "pratique", where: "IA locale, interface LLM" },
      { name: "sentence-transformers, embeddings", evidence: "pratique", where: "CV" },
      { name: "Prompt engineering", evidence: "pratique", where: "CV" },
      { name: "Vérification de citations, abstention", evidence: "conception", where: "SSP" },
      { name: "Pydantic AI, sorties structurées", evidence: "conception", where: "SSP" },
    ],
  },
  {
    id: "ml",
    title: "Data science & ML",
    skills: [
      { name: "scikit-learn — Pipeline, GroupKFold", evidence: "pratique", where: "Air Quality" },
      { name: "Ridge / RidgeCV, alpha par cible", evidence: "pratique", where: "SIMEXP" },
      { name: "Validation croisée sur séries temporelles", evidence: "pratique", where: "SIMEXP" },
      { name: "XGBoost, RFE, SelectKBest", evidence: "pratique", where: "Air Quality" },
      {
        name: "Clustering — KMeans, KMedoids, silhouette",
        evidence: "pratique",
        where: "Bike sharing",
      },
      { name: "Supervisé, métriques, reinforcement learning", evidence: "formation", where: "FML" },
    ],
  },
  {
    id: "stats",
    title: "Statistiques",
    skills: [
      { name: "Tests A/B, analyse de puissance", evidence: "pratique", where: "Echo" },
      { name: "ACP, AFC, ACM", evidence: "formation", where: "Applied Statistics" },
      {
        name: "Régression, ANOVA, tests d'hypothèses",
        evidence: "formation",
        where: "Applied Statistics",
      },
      { name: "R — dplyr, ggplot2, Quarto", evidence: "formation", where: "Applied Statistics" },
      {
        name: "Données manquantes, séries temporelles",
        evidence: "formation",
        where: "Applied Statistics",
      },
    ],
  },
  {
    id: "mlops",
    title: "MLOps & données",
    skills: [
      { name: "MLflow — tracking, Model Registry", evidence: "pratique", where: "Air Quality" },
      { name: "uv, pytest", evidence: "pratique", where: "Air Quality" },
      { name: "HDF5, git-annex, DataLad", evidence: "pratique", where: "SIMEXP" },
      { name: "SQL — MySQL, PostgreSQL", evidence: "pratique", where: "CV" },
      { name: "PostgreSQL + pgvector, Docker Compose", evidence: "conception", where: "SSP" },
    ],
  },
  {
    id: "infra",
    title: "Calcul & infrastructure",
    skills: [
      { name: "SLURM — cluster Rorqual, GPU H100", evidence: "pratique", where: "SIMEXP" },
      { name: "SSH, Bash / Awk", evidence: "pratique", where: "SIMEXP, CV" },
      { name: "AWS", evidence: "pratique", where: "Safran" },
      {
        name: "Services macOS (LaunchAgent), serveur MLX",
        evidence: "pratique",
        where: "IA locale",
      },
    ],
  },
  {
    id: "reseaux",
    title: "Réseaux & télécoms",
    skills: [
      {
        name: "Cisco IOS, VLAN, OSPF, ACL, DHCP / DNS",
        evidence: "formation",
        where: "CCNA 1 & 2",
      },
      { name: "IPv4 / IPv6, Wireshark, GNS3", evidence: "formation", where: "Licence, CV" },
      { name: "GSM / 4G / 5G, FTTH, xDSL", evidence: "formation", where: "Licence, CV" },
      {
        name: "Traitement du signal, chaîne de transmission",
        evidence: "pratique",
        where: "Simulateur Java",
      },
      { name: "Proxy de sécurité — Olfeo, ArticaProxy", evidence: "pratique", where: "Stage Dax" },
    ],
  },
  {
    id: "langages",
    title: "Langages & outils",
    skills: [
      { name: "Python", evidence: "pratique", where: "tous les projets data" },
      { name: "Java — JUnit, Maven", evidence: "pratique", where: "Simulateur" },
      { name: "MATLAB", evidence: "pratique", where: "Safran" },
      { name: "C", evidence: "formation", where: "CV" },
      { name: "Git, Conventional Commits", evidence: "pratique", where: "Air Quality" },
      { name: "LaTeX, Jupyter", evidence: "pratique", where: "SIMEXP, Bike sharing" },
    ],
  },
  {
    id: "regulation",
    title: "Régulation du numérique",
    skills: [
      { name: "RGPD, droit des données", evidence: "formation", where: "Data and Digital Society" },
      {
        name: "AI Act, régulation de l'IA",
        evidence: "formation",
        where: "Data and Digital Society",
      },
      {
        name: "Propriété intellectuelle",
        evidence: "formation",
        where: "Data and Digital Society",
      },
      { name: "AI Act, DORA, RGPD appliqués", evidence: "conception", where: "SSP" },
    ],
  },
];
