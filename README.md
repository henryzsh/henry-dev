# henry-dev

Portfólio e blog do Henry Kauã (desenvolvedor), em `dev.henrykaua.com.br`.
O site de vendas é outro projeto, em `henrykaua.com.br`.

Astro, só HTML e CSS estáticos: nenhuma página manda JavaScript de framework. O único script
(marca no menu a seção que está na tela, na home) é pequeno e vai num arquivo à parte: o CSP em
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
src/layouts/Base.astro     <head>, topo, rodapé e o script do menu
src/components/            topo, rodapé e as seções das páginas de projeto (components/home)
src/pages/                 index, sobre, movimento, sugeriu, area, blog, 404, rss.xml e sitemap.xml
src/content/blog/*.md      um arquivo por texto do blog
src/data/                  links, projetos, números que se repetem (numeros.ts) e dados do Google (site.ts)
src/styles/                base.css (comum), home.css e blog.css (por página)
public/                    fonte DM Sans, imagem do painel, favicon, robots e _headers (CSP)
DESIGN.md e design/        guia da marca nova: regras, cores, fontes, logo e peças (ainda não ligado às páginas)
wrangler.jsonc             Worker só de arquivos estáticos + domínio personalizado
```

## Novo texto no blog

Crie `src/content/blog/nome-do-texto.md` com este cabeçalho (o `resumo` é o texto do card na lista;
sem ele vale a `description`; se o valor tiver `: ` no meio, ponha entre aspas):

```md
---
title: Título do texto
description: Frase para o Google.
resumo: Texto do card na lista do blog.
pubDate: 2026-11-02
categoria: Backend
---
```

A categoria é uma destas: Backend, Privacidade, Segurança, Automação, Casos. O tempo de leitura é calculado pelo número de palavras.
Se o texto fala do Movimento, acrescente `caso: movimento` no cabeçalho: ele ganha a caixa que leva ao case.

## Ao mexer em páginas fixas

- Números que aparecem em mais de uma página (testes, sites medidos) ficam em `src/data/numeros.ts`. Eles envelhecem: o
  comentário no topo do arquivo diz como reconferir cada um e a data da última conferência.
- Mudou o conteúdo de sobre, movimento, sugeriu, area ou da home? Atualize `ATUALIZADO` em
  `src/data/site.ts`: é a data do sitemap.

## Deploy

`npm run deploy` publica em `dev.henrykaua.com.br`. Ele recusa se houver mudança sem commit, para o site no ar
sempre bater com o git. No primeiro deploy o Cloudflare cria o DNS e o
certificado desse subdomínio (a zona `henrykaua.com.br` precisa estar na mesma conta).
No site de vendas, a rota `/dev` já redireciona (301) para cá.

## Decisões

Por que Astro, por que um projeto separado do site de vendas e o plano completo estão em
`docs/ARQUITETURA.md` do repositório do site de vendas (privado).
