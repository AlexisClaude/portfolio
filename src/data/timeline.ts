/** Parcours chronologique (source : CV et coffre Obsidian), du plus récent au plus ancien. */

export interface TimelineEntry {
  readonly period: string;
  readonly title: string;
  readonly organisation: string;
  readonly detail: string;
  readonly kind: "formation" | "experience" | "certification" | "jalon";
}

export const timeline: readonly TimelineEntry[] = [
  {
    period: "Sept. 2027",
    title: "Disponible",
    organisation: "Après le cycle ingénieur",
    detail: "Diplôme d'ingénieur IMT Atlantique prévu en juin 2027.",
    kind: "jalon",
  },
  {
    period: "Mai → août 2026",
    title: "Stage de recherche (PSI)",
    organisation: "SIMEXP, CRIUGM — projet CNeuroMod, Montréal",
    detail:
      "Pipeline d'encodage cérébral voxel par voxel à partir de TRIBE v2, validé contre une baseline de permutation, sur le cluster Rorqual.",
    kind: "experience",
  },
  {
    period: "Sept. 2024 → aujourd'hui",
    title: "Apprenti ingénieur IA",
    organisation: "Safran Helicopter Engines, Bordes",
    detail:
      "Système RAG (LangChain, base vectorielle MySQL, AWS) pour la documentation de maintenance ; outil MATLAB d'analyse des enregistreurs de vol (2025).",
    kind: "experience",
  },
  {
    period: "Sept. 2024 → juin 2027",
    title: "Ingénieur en Informatique, Réseaux et Télécommunications",
    organisation: "IMT Atlantique — spécialité Data Science",
    detail:
      "Applied Statistics, Fundamentals of Machine Learning, Data Science Toolkit, Data and Digital Society, Transitions écologiques et sociétales.",
    kind: "formation",
  },
  {
    period: "Avr. → juin 2024",
    title: "Stage infrastructure réseau",
    organisation: "Collectivité locale, Dax",
    detail:
      "Preuve de concept d'un serveur proxy (Olfeo, ArticaProxy) pour renforcer la sécurité du réseau.",
    kind: "experience",
  },
  {
    period: "2024",
    title: "Cisco CCNA 1 & 2",
    organisation: "Networking Fundamentals",
    detail: "Configuration de commutateurs et de routeurs, VLAN, OSPF, ACL.",
    kind: "certification",
  },
  {
    period: "Sept. 2022 → juin 2024",
    title: "Licence Réseaux et Télécommunications",
    organisation: "La Rochelle Université",
    detail: "Infrastructure réseau, protocoles de télécommunication, administration système.",
    kind: "formation",
  },
];

export const kindLabels: Record<TimelineEntry["kind"], string> = {
  formation: "Formation",
  experience: "Expérience",
  certification: "Certification",
  jalon: "Jalon",
};
