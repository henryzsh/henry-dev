# henry-dev

Portfólio e blog do Henry Kauã (desenvolvedor), em `dev.henrykaua.com.br`.
O site de vendas é outro projeto, em `henrykaua.com.br`.

Astro, só HTML e CSS estáticos: nenhuma página manda JavaScript de framework. O único script
(anima o personagem do topo) é pequeno e vai num arquivo à parte: o CSP em
`public/_headers` não deixa script embutido no HTML.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor local com recarga |
| `npm run build` | gera o site em `dist/` |
| `npm run typecheck` | confere os tipos das páginas (roda também no CI) |
| `npm run preview` | serve o `dist/` localmente |
| `npm run deploy` | build e publicação no Cloudflare (Workers com arquivos estáticos) |

## Como é organizado

```
src/layouts/Base.astro     <head> (SEO e compartilhamento), topo e rodapé
src/components/            topo e item da lista de textos
src/pages/                 index, blog, 404, rss.xml, sitemap.xml e llms.txt (resumo para buscadores com IA)
src/content/blog/*.md      um arquivo por texto do blog
src/data/                  links, cases, sites e dados do Google (site.ts)
src/styles/                base.css (comum), home.css e blog.css (por página)
public/                    fonte Manrope, imagens, currículo, favicon, robots, _redirects e _headers (CSP)
scripts/boneco.py          gera os quadros do personagem do topo
wrangler.jsonc             Worker só de arquivos estáticos + domínio personalizado
```

## Novo texto no blog

Crie `src/content/blog/nome-do-texto.md` com este cabeçalho (se um valor tiver `: ` no meio, ponha entre
aspas):

```md
---
title: Título do texto
description: Frase para o Google.
pubDate: 2026-11-02
categoria: Dev
tags: [Python]
capa: /img/og-nome-do-texto.png
---
```

A categoria é uma destas: Automação, Dev, Anime, Jogos. O tempo de leitura é calculado pelo número de palavras.
`tags` e `capa` são opcionais. A `capa` é a imagem de compartilhamento (1200x630); sem ela vale a do site.
Se o texto é a história de um case, acrescente o card em `src/data/cases.ts`. Ferramenta nova nas `tags`? Ponha o SVG em
`public/img/ferramentas/` e o nome em `icones`; sem isso, ela aparece só com o nome.

## Ao mexer em páginas fixas

- As páginas antigas (sobre, movimento, sugeriu e area) levam para a home em `public/_redirects`. Se alguma voltar, tire a linha dela.
- Mudou o conteúdo da home? Atualize `ATUALIZADO` em
  `src/data/site.ts`: é a data do sitemap.

## Deploy

Automático: com o repositório conectado em Workers, `henry-dev`, Settings, Builds no painel do Cloudflare, cada merge na
`main` publica o site. Build: `npm run build`. Deploy: `npx wrangler deploy`.

Pelo computador: `npm run deploy` publica em `dev.henrykaua.com.br`. Ele recusa se houver mudança sem commit, para o site no ar
sempre bater com o git. No primeiro deploy o Cloudflare cria o DNS e o
certificado desse subdomínio (a zona `henrykaua.com.br` precisa estar na mesma conta).
No site de vendas, a rota `/dev` já redireciona (301) para cá.

## Decisões

Por que Astro, por que um projeto separado do site de vendas e o plano completo estão em
`docs/ARQUITETURA.md` do repositório do site de vendas (privado).
