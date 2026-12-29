# Regras deste repositório

- Textos em pt-BR, sem travessão (— ou –). Clientes sempre no masculino.
- Mexeu no conteúdo da home? Atualize `ATUALIZADO` em `src/data/site.ts` (data do sitemap).
- Case novo na home é um item em `src/data/cases.ts` e abre um texto do blog. Número de resultado só com fonte: o texto do Henry ou o repositório do projeto.
- Nenhum script embutido no HTML: o CSP em `public/_headers` não deixa. Script vai em arquivo.
- Ao trocar uma imagem ou a fonte, mude também o nome do arquivo: eles ficam 30 dias no cache do navegador.

## Servidor de desenvolvimento

Suba em segundo plano com `astro dev --background`. Gerencie com `astro dev stop`, `astro dev status` e `astro dev logs`.
