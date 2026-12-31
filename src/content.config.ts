import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    /** Dia da última mudança no texto, se houve. */
    atualizado: z.coerce.date().optional(),
    categoria: z.enum(["Automação", "Dev", "Anime", "Jogos"]),
    // Ferramentas mostradas no topo do texto.
    tags: z.array(z.string()).default([]),
    // Imagem de compartilhamento própria (1200x630, em public/img); sem ela, vale a do site.
    capa: z.string().optional(),
  }),
});

export const collections = { blog };
