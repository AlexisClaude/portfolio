/** Collections de contenu : chaque projet est validé par un schéma Zod au build. */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const metric = z.object({
  value: z.string(),
  label: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().int().positive(),
    context: z.string(),
    period: z.string(),
    role: z.string(),
    status: z.enum(["terminé", "en cours"]),
    stack: z.array(z.string()).min(1),
    metrics: z.array(metric).default([]),
    /** Notes Obsidian ou documents d'où proviennent les faits (traçabilité). */
    sources: z.array(z.string()).min(1),
  }),
});

/** Travaux courts, sans page dédiée (CV) : affichés en liste compacte. */
const works = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/works" }),
  schema: z.object({
    title: z.string(),
    context: z.string(),
    period: z.string(),
    stack: z.array(z.string()).min(1),
    order: z.number().int().positive(),
    source: z.string(),
  }),
});

export const collections = { projects, works };
