import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    categoria: z.enum(["Backend", "Privacidade", "Segurança", "Automação", "Casos"]),
    // Ferramentas mostradas no topo do texto.
    tags: z.array(z.string()).default([]),
    // Imagem de compartilhamento própria (1200x630, em public/img); sem ela, vale a do site.
    capa: z.string().optional(),
    // false: a página continua no ar, mas não aparece na home, na lista do blog nem no RSS.
    listado: z.boolean().default(true),
  }),
});

export const collections = { blog };
