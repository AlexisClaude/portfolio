/** Identité publique et liens : source unique pour tout le site. */

/** Marqueur des informations absentes des sources (coffre Obsidian, CV). */
export const A_COMPLETER = "[À COMPLÉTER]";

export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly specialty: string;
  readonly school: string;
  readonly availability: string;
  readonly doctrine: string;
  readonly email: string;
  readonly githubUrl: string;
  readonly githubHandle: string;
  /** `null` tant que l'URL n'est pas fournie : affichée comme « [À COMPLÉTER] ». */
  readonly linkedinUrl: string | null;
  readonly siteUrl: string;
  readonly languages: readonly { readonly name: string; readonly level: string }[];
}

export const profile: Profile = {
  name: "Alexis Claudé",
  title: "Ingénieur en Informatique, Réseaux et Télécommunications",
  specialty: "spécialité Data Science",
  school: "IMT Atlantique",
  availability: "Disponible en septembre 2027",
  doctrine: "Pas 100\u00a0% sûr, mais 100\u00a0% vérifiable.",
  email: "alex.claude.33@gmail.com",
  githubUrl: "https://github.com/AlexisClaude",
  githubHandle: "AlexisClaude",
  linkedinUrl: null,
  siteUrl: "https://alexisclaude.github.io",
  languages: [
    { name: "Français", level: "langue maternelle" },
    { name: "Anglais", level: "B1" },
    { name: "Espagnol", level: "intermédiaire" },
  ],
};

/** Ancres de la page d'accueil, numérotées comme des sections éditoriales. */
export const sections = [
  { id: "projets", number: "01", label: "Projets" },
  { id: "pipeline", number: "02", label: "Méthode" },
  { id: "savoir-faire", number: "03", label: "Savoir-faire" },
  { id: "parcours", number: "04", label: "Parcours" },
  { id: "contact", number: "05", label: "Contact" },
] as const;
