---
title: Como a emissão do FGTS no escritório saiu de horas para minutos
description: Como troquei um robô que dependia da tela por uma automação em Python e Playwright que emite as guias de FGTS de mais de 50 empresas em 10 a 15 minutos.
pubDate: 2026-12-29
categoria: Automação
tags: [Python, Playwright]
capa: /img/og-fgts.png
---

Só para baixar a guia mensal de FGTS dos clientes, o escritório de contabilidade onde trabalho, na TI, esperava uma ou duas horas por uma automação que vivia quebrando. A guia do consignado, com as parcelas de empréstimo descontadas do salário, o Departamento Pessoal ainda fazia à mão. Quando peguei esse problema, comecei olhando para as falhas da automação para entender o que precisava mudar.

## O robô que dependia da tela

Essa automação era um robô (RPA) que operava o Fortes, o sistema usado pelo setor. Ele reconhecia imagens na tela e clicava botão por botão, como um colaborador faria, até gerar a guia mensal.

Por depender do que aparecia na tela, bastava o Fortes mudar a interface para uma parte quebrar, e lá ia eu refazer. O mesmo acontecia quando a máquina não abria o sistema direito. E, mesmo nos dias em que tudo funcionava, ele só entregava o mensal, porque o Fortes não emite o consignado.

## Primeiro, entender como o setor trabalhava

Para as duas guias saírem juntas, a automação precisaria mudar. Para isso, eu tinha que descobrir como o consignado era feito, então fui conversar com o pessoal do setor. Um colaborador me mostrou que fazia essa guia pelo portal FGTS Digital. Perguntei se o mensal também dava para emitir por lá, e dava.

Essa foi a parte mais difícil do projeto, porque eu não usava o portal. O que mais me confundiu foi passar de uma empresa para outra. Eu não sabia que dava para fazer isso sem o certificado de cada cliente: o escritório tem procuração das empresas, então um único login com o certificado dele dá acesso a todas.

Também precisei entender a diferença entre as duas guias. A mensal recolhe o FGTS dos funcionários. A do consignado recolhe as parcelas do empréstimo do Crédito do Trabalhador, descontadas do salário, e o DP precisava dela separada. Por último, aprendi como o setor consultava as pendências de cada empresa.

## Como a automação funciona

Com o processo entendido, escrevi a automação em Python, usando o Playwright para controlar o Chrome. Quem usa é o próprio DP: monta uma planilha com as empresas, que passam de 50, envia para um site interno e inicia a automação por lá.

O login pede certificado digital e captcha, e essa etapa continua com uma pessoa. Enquanto isso, o programa observa o endereço da página. Quando o portal para de carregar e o botão de trocar perfil aparece, ele entende que o login deu certo e assume.

A partir daí, ele busca a lista de empresas por uma API, filtra os clientes ativos e troca de perfil no portal, empresa por empresa. Com o mesmo login, emite a guia mensal, depois a do consignado e, por fim, consulta as pendências.

Com isso, as guias passaram a sair em minutos e, depois do login, ninguém precisa acompanhar a tela. Isso criou um cuidado novo: antes, quem emitia podia notar um débito de outro mês, e agora o próprio programa precisava conferir isso.

## Cuidados para não emitir guia errada

Essa conferência acontece antes de clicar em emitir. A automação verifica se só há débitos do mês esperado. Ela também confere se o consignado não entrou na guia mensal, porque o portal o inclui ali sozinho.

Outro risco é o PDF não baixar mesmo com a guia já gerada, o que poderia levar a uma emissão repetida. Para evitar isso, cada clique é anotado em um registro antes de acontecer. Se o arquivo não chega, o programa procura a guia na consulta do portal, reimprime e usa a biblioteca pypdf para ler o PDF e conferir o mês. Quando não consegue confirmar, avisa para a TI e o DP.

## O que mudou

Comecei o projeto para ajudar o Departamento Pessoal, e o efeito acabou passando dele. Com as conferências no lugar, deu para confiar a emissão à automação. O que levava uma ou duas horas agora leva uns 10 a 15 minutos, e o setor ganhou esse tempo sem precisar mais fazer o consignado à mão. Na TI, deixamos de consertar o robô a cada mudança no Fortes, que ficou guardado como plano B. Já são uns dois ou três meses rodando sem problema.

## O cliente também ganhou

A mudança para o portal ainda me permitiu fazer algo novo: saber quais clientes estão com pendência no FGTS. A consulta só lê os dados, e outra automação envia um aviso por e-mail a cada um deles.

Agora o cliente fica sabendo da pendência e pode entrar em contato com o escritório para regularizar. Um projeto que começou dentro de um setor passou a ajudar também quem contrata o escritório.

## Termos que aparecem no texto

- **FGTS:** depósito que a empresa faz todo mês numa conta do trabalhador.
- **Departamento Pessoal (DP):** setor que cuida da folha e das obrigações com os funcionários.
- **RPA:** um robô de software que repete na tela os cliques de uma pessoa.
- **Portal FGTS Digital:** o site do governo onde as guias são emitidas.
- **Certificado digital:** a identidade eletrônica usada para entrar no portal.
- **Procuração:** autorização para o escritório agir em nome de um cliente.
- **Captcha:** o teste que o site faz para confirmar que há uma pessoa ali.
- **Python:** a linguagem de programação da automação.
- **Playwright:** ferramenta que permite a um programa controlar o navegador.
- **API:** um canal para um programa pedir dados a outro.
- **pypdf:** biblioteca de Python que lê arquivos PDF.
