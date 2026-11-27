/**
 * Chaîne de vérification du projet « Agents IA juridiques SSP », telle que retenue
 * par l'équipe le 19 novembre 2026 (décisions à valider, pas un état d'implémentation).
 * Source : coffre Obsidian, « Architecture technique, preuves et confidentialité ».
 */

export type NodeId =
  "lire" | "decouper" | "retrouver" | "analyser" | "verifier" | "note" | "abstention";

export interface PipelineNode {
  readonly id: NodeId;
  readonly step: string;
  readonly label: string;
  readonly role: string;
  readonly tool: string;
  readonly control: string;
  readonly kind: "step" | "output" | "abstain";
}

export interface PipelineEdge {
  readonly from: NodeId;
  readonly to: NodeId;
}

export type ScenarioId = "verifie" | "citation" | "scan";

export interface Scenario {
  readonly id: ScenarioId;
  readonly label: string;
  readonly path: readonly NodeId[];
  readonly outcome: string;
}

export const pipelineNodes: readonly PipelineNode[] = [
  {
    id: "lire",
    step: "01",
    label: "Lire",
    role: "Extraire texte, pages, tableaux et positions du DOCX ou du PDF.",
    tool: "Docling (repli : Marker si les tableaux échouent)",
    control:
      "Un scan sans couche texte produit un échec explicite, jamais une conclusion d'absence.",
    kind: "step",
  },
  {
    id: "decouper",
    step: "02",
    label: "Découper",
    role: "Découper par article puis par alinéa, avec un préfixe de contexte.",
    tool: "Découpage structurel juridique (repli : fenêtres fixes)",
    control: "Chaque passage garde sa position exacte : document, version, offsets.",
    kind: "step",
  },
  {
    id: "retrouver",
    step: "03",
    label: "Retrouver",
    role: "Chercher les passages utiles par le sens et par les mots exacts, puis reclasser.",
    tool: "BGE-M3 ou Qwen3-Embedding-0.6B, PostgreSQL + pgvector",
    control: "Le RAG ne garantit pas la vérité : il ne fait que proposer des candidats.",
    kind: "step",
  },
  {
    id: "analyser",
    step: "04",
    label: "Analyser",
    role: "Extraire les clauses et les comparer au playbook avec un modèle local.",
    tool: "Modèle open-weights local, sortie JSON contrainte (Pydantic AI)",
    control: "Le modèle n'est autonome qu'à l'intérieur de l'étape, jamais sur l'enchaînement.",
    kind: "step",
  },
  {
    id: "verifier",
    step: "05",
    label: "Vérifier",
    role: "Contrôler chaque affirmation avant qu'elle n'atteigne le juriste.",
    tool: "Code (citation verbatim) + MiniCheck (soutien sémantique)",
    control: "Quatre verrous : sortie structurée, citation exacte, soutien, abstention calibrée.",
    kind: "step",
  },
  {
    id: "note",
    step: "→",
    label: "Note au juriste",
    role: "Rendre une synthèse où chaque affirmation renvoie à son passage source.",
    tool: "Interface Streamlit",
    control: "Chaque étape est typée, journalisée et rejouable.",
    kind: "output",
  },
  {
    id: "abstention",
    step: "×",
    label: "Non vérifié",
    role: "S'abstenir plutôt qu'affirmer sans preuve suffisante.",
    tool: "Seuil d'abstention calibré",
    control: "Le vérificateur est lui-même validé sur des cas pièges annotés par des humains.",
    kind: "abstain",
  },
];

export const pipelineEdges: readonly PipelineEdge[] = [
  { from: "lire", to: "decouper" },
  { from: "decouper", to: "retrouver" },
  { from: "retrouver", to: "analyser" },
  { from: "analyser", to: "verifier" },
  { from: "verifier", to: "note" },
  { from: "verifier", to: "abstention" },
  { from: "lire", to: "abstention" },
];

export const scenarios: readonly Scenario[] = [
  {
    id: "verifie",
    label: "Preuve trouvée",
    path: ["lire", "decouper", "retrouver", "analyser", "verifier", "note"],
    outcome:
      "La citation existe mot pour mot et soutient l'affirmation : la note part au juriste avec sa référence.",
  },
  {
    id: "citation",
    label: "Citation introuvable",
    path: ["lire", "decouper", "retrouver", "analyser", "verifier", "abstention"],
    outcome:
      "Le passage cité n'existe pas tel quel dans le contrat : le système répond « non vérifié ».",
  },
  {
    id: "scan",
    label: "Scan sans texte",
    path: ["lire", "abstention"],
    outcome:
      "Le document est un scan sans couche texte : abstention dès la lecture, sans conclure à l'absence de clause.",
  },
];
