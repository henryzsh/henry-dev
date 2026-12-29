import type { APIRoute } from "astro";
import { cases } from "../data/cases";
import { curriculo, email, github, linkedin } from "../data/links";
import { postsRecentes } from "../data/site";
import { sites } from "../data/sites";

// Resumo do site em texto puro, para buscadores com IA (llmstxt.org). Sai dos mesmos dados das páginas.
export const GET: APIRoute = async ({ site }) => {
  const u = (c: string) => new URL(c, site).href;
  const posts = await postsRecentes();
  const txt = `# Henry Kauã

> Desenvolvedor full stack em Fortaleza, CE, Brasil. Trabalha com TI na Avanço Contabilidade, onde cria RPA, automações, integrações e sistemas internos.

## Textos

${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join("\n")}

## Problemas reais resolvidos

${cases.map((c) => `- [${c.nome}](${u(`/blog/${c.texto}/`)}): ${c.problema} ${c.feito} Resultado: ${c.resultado.toLowerCase()}.`).join("\n")}

## Sites

${sites.map((s) => `- [${s.nome}](${s.url}): ${s.ramo}`).join("\n")}

## Contato

- E-mail: ${email}
- [LinkedIn](${linkedin})
- [GitHub](${github})
- [Currículo em PDF](${u(curriculo)})
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
