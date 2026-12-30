import { getCollection } from "astro:content";
import { avanco, github, linkedin } from "./links";

// Textos que aparecem nas listas, do mais novo para o mais antigo. Com `listado: false` a página existe, mas fica fora delas.
export const postsRecentes = async () => (await getCollection("blog", (p) => p.data.listado)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

// Imagem de compartilhamento padrão. Ao trocar, mude o nome: WhatsApp e LinkedIn guardam a antiga pelo endereço.
export const ogPadrao = "/img/og-henry.png";

// Data por extenso em UTC (a pubDate é meia-noite UTC).
export const dia = (d: Date) => d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Data da última mudança de conteúdo nas páginas fixas. Atualize quando mexer em alguma delas (vai pro sitemap).
export const ATUALIZADO = "2026-12-30";

// Tempo de leitura do texto do blog: palavras do .md divididas por 200 por minuto, no mínimo 1.
export const leitura = (texto = "") => `${Math.max(1, Math.round(texto.split(/\s+/).filter(Boolean).length / 200))} min de leitura`;

// Pessoa descrita nos dados estruturados.
export const pessoa = (site: string) => ({
  "@type": "Person",
  "@id": `${site}/#henry`,
  name: "Henry Kauã",
  alternateName: "henryzsh",
  image: `${site}/img/avatar-henry.png`,
  description: "Desenvolvedor full stack em Fortaleza. Trabalha com TI numa contabilidade, com RPA, automações e integrações.",
  jobTitle: "Assistente de TI",
  url: `${site}/`,
  address: { "@type": "PostalAddress", addressLocality: "Fortaleza", addressRegion: "CE", addressCountry: "BR" },
  worksFor: { "@type": "Organization", name: "Avanço Contabilidade", url: avanco },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Faculdade Senac Ceará" },
  sameAs: [github, linkedin],
  knowsAbout: ["Python", "JavaScript", "TypeScript", "SQL", "Playwright", "n8n", "FastAPI", "RPA", "Automação de processos", "Integração de sistemas"],
});

export const migalhas = (site: string, itens: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: itens.map(([name, caminho], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site}${caminho}` })),
});
