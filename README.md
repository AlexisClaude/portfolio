# Portfolio — Alexis Claudé

Site personnel d'Alexis Claudé, ingénieur en Informatique, Réseaux et Télécommunications,
spécialité Data Science (IMT Atlantique). C'est un site **statique**, construit avec Astro et
publié sur GitHub Pages : <https://alexisclaude.github.io>.

Le contenu suit une règle simple : **aucun fait sans source**. Chaque chiffre, compétence ou
projet vient du coffre Obsidian de l'auteur ou de son CV (voir [`docs/sources.md`](docs/sources.md)),
et ce qui manque est signalé par `[À COMPLÉTER]` plutôt qu'inventé.

## Stack

| Brique      | Choix                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| Framework   | Astro 7, sortie statique, îlots React 19                                                                                 |
| Langage     | TypeScript (preset `strictest`, aucun `any`)                                                                             |
| Styles      | Tailwind CSS v4 (configuration CSS-first via `@theme`)                                                                   |
| Animations  | Motion (`motion/react`) dans l'îlot du pipeline, Lenis pour le défilement ; tout est coupé sous `prefers-reduced-motion` |
| Contenu     | Collections de contenu validées par Zod (`src/content.config.ts`)                                                        |
| Polices     | Instrument Serif, Geist, Geist Mono — auto-hébergées via Fontsource                                                      |
| Qualité     | ESLint (flat config), Prettier, `astro check`                                                                            |
| Déploiement | GitHub Actions → GitHub Pages                                                                                            |

## Commandes

```bash
npm install          # installe les dépendances verrouillées
npm run dev          # serveur de développement (http://localhost:4321)
npm run build        # astro check puis build statique dans dist/
npm run preview      # sert dist/ localement
npm run lint         # ESLint
npm run format       # Prettier (écriture) ; format:check pour vérifier
npm run og           # régénère public/og.png (image de partage)
```

## Structure

```
src/
  content/projects/   études de cas (Markdown + frontmatter validé)
  content/works/      travaux courts, sans page dédiée
  data/               profil, compétences, parcours, graphe du pipeline
  components/         sections, tableau de spécifications, îlot PipelineExplorer.tsx
  layouts/            gabarit commun et gabarit des pages légales
  pages/              accueil, /projets/[slug], mentions légales, confidentialité, 404, robots.txt
  styles/global.css   design system : tokens vert sapin, grille, typographie
```

Pour modifier l'identité, les liens ou la disponibilité, éditer `src/data/profile.ts`. Pour
ajouter une étude de cas, créer un fichier dans `src/content/projects/` : le build échoue si le
frontmatter ne respecte pas le schéma.

## Conformité

- **LCEN** : `/mentions-legales`, accessible depuis le pied de page de toutes les pages. L'éditeur
  étant un particulier non professionnel, son adresse et son téléphone ne sont pas publiés.
- **RGPD / CNIL** : `/politique-de-confidentialite`. Aucun cookie, aucun traceur, aucune mesure
  d'audience, polices auto-hébergées. Seule la préférence de thème est stockée en `localStorage`.
- **Accessibilité** : HTML sémantique, lien d'évitement, focus visible, graphe utilisable au
  clavier avec une version texte équivalente, contrastes vérifiés.

## Reste à compléter

| Emplacement                                        | Information manquante                                          |
| -------------------------------------------------- | -------------------------------------------------------------- |
| `src/data/profile.ts` (`linkedinUrl`)              | URL du profil LinkedIn                                         |
| `src/content/projects/rag-maintenance-safran.md`   | Architecture, volumétrie et résultats publiables du RAG Safran |
| `src/content/projects/agents-ia-juridiques-ssp.md` | Résultats chiffrés de la preuve de concept                     |
| `src/content/projects/bike-sharing-clustering.md`  | Contribution individuelle dans l'équipe                        |
| `src/content/projects/echo-croissance.md`          | Contribution individuelle                                      |
| `src/pages/mentions-legales.astro`                 | Adresse de l'hébergeur à vérifier, téléphone de l'hébergeur    |

## Licence

Le code est consultable publiquement. Sauf mention contraire, les textes et contenus restent la
propriété de l'auteur.
