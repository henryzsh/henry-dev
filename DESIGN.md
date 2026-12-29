# Henry

Preto, off-white e um laranja que só aparece quando tem motivo. Este guia vale para tudo que leva a marca do Henry: o site de vendas, o portfólio e o que vier depois.

## Regra principal

Todo elemento precisa ter um propósito. Antes de pôr um enfeite, um destaque ou uma animação, diga em uma frase o que aquilo comunica. Se a resposta for "fica bonito", deixe de fora.

## O que é da marca e o que é de cada site

| | Da marca, igual em todos | Site de vendas | Portfólio |
|---|---|---|---|
| Cores, letras, logo, botões e cantos | Sim | | |
| Cabeçalho de vidro e mosaico no rodapé | Sim | | |
| Objetivo da página | | A pessoa chamar no WhatsApp | A pessoa ver o trabalho e entender como foi feito |
| O que ocupa mais espaço | | A oferta e as dúvidas | Os projetos |
| Preço e botão flutuante de WhatsApp | | Sim | Não |
| Termo técnico | | Não | Sim, quando ajuda quem é da área |

O portfólio deve parecer da mesma pessoa, não ser a mesma página.

## Cores

- `preto` e `off-white` fazem quase tudo. As seções claras alternam `off-white` e `branco`, separadas por uma `linha`.
- O preto cheio fica no começo e no fim da página: topo e rodapé.
- `laranja` é o único destaque. Usos: ponto da logo, uma ou duas palavras do título, quadradinho de marcador, sublinhado de link, sinal de mais das dúvidas e contorno de foco.
- Laranja sobre claro não tem contraste para texto pequeno. Use só em título de 24px ou mais.
- Em cima do laranja, o texto é preto.
- Botão nunca é laranja.
- Sem degradê, a não ser o brilho do vidro no cabeçalho.

## Letras

- Títulos: Bricolage Grotesque estreita, peso 800, em maiúsculas, linhas bem juntas.
- Todo o resto: Manrope. Título dentro de cartão também é Manrope, com maiúscula só no começo.
- O nome na logo usa a Bricolage na largura normal, minúscula. É a única exceção.
- Nada de fonte que apareça uma vez só.
- Texto corrido com no máximo 80 letras por linha.
- Para trecho de código, use a fonte mono do sistema.

## Espaço e formato

- Conteúdo com no máximo 1120px. Todas as seções começam na mesma margem esquerda.
- O espaço de cima e o de baixo da seção são iguais: 112px no computador e 72px no celular.
- Cartão tem contorno fino e canto de 24px, sem sombra. Sombra só em janela com print e no que flutua por cima da página.
- Botão, opção e campo têm canto de 12px, como os blocos da logo. O menu de cima tem canto de 23px. Só o selo é uma pílula, para não parecer botão.
- Marcador, avatar e ícone são quadradinhos de canto arredondado. Redondo só no ponto da logo, no botão flutuante, no toque do dedo em animação e na bolinha de notificação.
- O que se toca tem no mínimo 44px de altura.

## Ícones

Desenho de linha com 2,5px, pontas arredondadas, uma parte cheia em preto e um detalhe em laranja. Sem emoji.

## Movimento

- Mexe: a entrada dos títulos, o botão ao passar o mouse ou tocar, as perguntas abrindo e uma cena que explique algo.
- Fica parado: links, cartões e fundos.
- Uma cena animada por página, com tempo para ler cada passo.
- Quem pede menos movimento no aparelho vê tudo parado e completo.

## Jeito de escrever

- Primeira pessoa e frase curta: "Eu só publico depois que você aprovar."
- Português do dia a dia, com "pra" e "você". Sem inglês quando existe a palavra em português.
- Diz o que acontece, não elogia o próprio trabalho.
- Nunca diminui quem lê. "Pequenos negócios", por exemplo, ficou de fora.
- Sem travessão.

## Já testado e recusado

Não proponha de novo sem um motivo novo:

- ponto pulsando em botão;
- bolinha como marcador;
- animação em link, no menu, no texto ou no rodapé;
- quadrado solto como enfeite no cartão;
- fonte com serifa no título;
- degradê em forma de sol;
- botão, campo e menu em pílula: foi trocado pelo canto de 12px;
- foto do Henry na página de vendas.

## Antes de dar por pronto

1. Olhar em 390px e em 1440px.
2. Conferir que nada passa da largura da tela.
3. Navegar só com o teclado e ver o contorno de foco.
4. Ligar "reduzir movimento" e ver se nada some.
5. Texto com contraste de 4,5 para 1; título grande, 3 para 1.

## O que muda aqui, quando for a hora

Hoje o portfólio usa creme, amarelo e a fonte DM Sans. Ao trocar:

| Hoje em `src/styles/base.css` | Passa a ser |
|---|---|
| `--paper` `#f8f5ed` | `--off-white` ou `--branco` |
| `--ink` `#000000` | `--preto` |
| `--body` `#3d3d3a` | `--texto` |
| `--muted` `#5c5c5c` | `--texto-fraco` |
| `--hair` e `--hair2` | `--linha` |
| `--accent` `#ffda6e` no botão | botão preto; o laranja não é fundo de botão |
| `--sans` DM Sans | `--font-texto`, com `--font-titulo` nos títulos |
| bolinha do `.chip` | quadradinho |

As regras do `AGENTS.md` continuam valendo: sem travessão, sem script embutido no HTML e nome de arquivo novo ao trocar fonte ou imagem.

## Onde está cada coisa

- `design/marca.css`: cores, espaços, cantos e as peças prontas, com nomes que começam em `hk-`.
- `design/fonts/`: os arquivos das fontes e as licenças.
- `design/h-preto.svg` e `design/h-claro.svg`: o H da logo.

Nada disso está ligado às páginas ainda: a pasta `design/` fica fora do `public/` e não vai ao ar. Na hora de usar, as fontes vão para `public/fonts/` e o caminho delas no CSS muda junto.
