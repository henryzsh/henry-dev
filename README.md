<p align="center">
  <a href="https://dev.henrykaua.com.br"><img src="public/img/og-henry.png" alt="Henry Kauã, desenvolvedor full stack em Fortaleza" width="720"></a>
</p>

<h1 align="center">dev.henrykaua.com.br</h1>

<p align="center">Meu portfólio e blog de desenvolvedor.<br><strong><a href="https://dev.henrykaua.com.br">Ver o site no ar</a></strong></p>

Eu gosto de devolver tempo pras pessoas. Trabalho com TI numa contabilidade em Fortaleza e crio RPA, automações e integrações. Aqui eu conto os problemas reais que resolvi e escrevo sobre dev e outros assuntos do meu interesse.

## Problemas reais, resolvidos em produção

| Projeto | O que mudou | Feito com |
|---|---|---|
| [Guias de FGTS](https://dev.henrykaua.com.br/blog/fgts-de-horas-para-minutos/) | De 1 a 2 horas para 10 a 15 minutos | Python e Playwright |
| [Relatórios mensais do DP](https://dev.henrykaua.com.br/blog/relatorios-mensais-em-segundos/) | De 1 a 2 horas para segundos | Python e SQL Server |

## Sobre este site

- **Leve de verdade:** feito em [Astro](https://astro.build), entrega só HTML e CSS. O único script próprio anima o personagem do topo.
- **Seguro:** nenhum script embutido na página e uma política de segurança (CSP) que só libera o que o site usa.
- **Respeita quem visita:** conta visitas com o Cloudflare Web Analytics, sem cookie.
- **Fácil de achar:** dados estruturados, mapa do site, RSS e um resumo em texto para buscadores com IA.

## Rodar no seu computador

Precisa do Node 22.23.4 ou mais novo.

```bash
npm install
npm run dev
```

Antes de enviar uma mudança, `npm run typecheck` e `npm run build` mostram se está tudo certo. O que entra na `main` vai ao ar sozinho, pela Cloudflare.

## Publicar um texto

Cada texto do blog é um arquivo Markdown com este cabeçalho:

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

Mudou um texto já publicado? Acrescente `atualizado: AAAA-MM-DD` ao cabeçalho, para o Google saber.

As categorias são Automação, Dev, Anime e Jogos. `tags` e `capa` são opcionais, e o tempo de leitura é calculado sozinho.

## Contato

[GitHub](https://github.com/henryzsh) · [LinkedIn](https://www.linkedin.com/in/henry-kaua/) · [Quer um site?](https://henrykaua.com.br)
