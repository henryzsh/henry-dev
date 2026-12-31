---
title: Como a emissão do FGTS no escritório saiu de horas para minutos
description: Como troquei um robô que dependia da tela por uma automação em Python e Playwright que emite as guias de FGTS de mais de 50 empresas em 10 a 15 minutos.
pubDate: 2026-12-29
atualizado: 2026-12-31
categoria: Automação
tags: [Python, Playwright]
capa: /img/og-fgts.png
---

No escritório de contabilidade onde trabalho, na TI, eu rodava uma automação que levava uma ou duas horas para baixar a guia mensal de FGTS dos clientes, e ela vivia quebrando. A guia do consignado, com as parcelas de empréstimo descontadas do salário, o Departamento Pessoal ainda fazia à mão.

## O robô que dependia da tela

Essa automação era um robô (RPA) que operava o Fortes, o sistema usado pelo setor. Ele reconhecia imagens na tela e clicava botão por botão, como um colaborador faria, até gerar a guia mensal.

Como ele dependia do que aparecia na tela, era só o Fortes mudar alguma coisa para uma parte quebrar, e lá ia eu refazer. Também dava problema quando a máquina não abria o sistema direito. Aquilo me deixava com raiva, e eu já estava querendo mudar aquela automação. E, mesmo quando tudo funcionava, ele só baixava o mensal, porque o Fortes não emite o consignado.

## Primeiro, entender como o setor trabalhava

Para as duas guias saírem juntas, a automação precisaria mudar. Para isso, eu tinha que descobrir como o consignado era feito, então fui conversar com o pessoal do setor. Um colaborador me mostrou que fazia essa guia pelo portal FGTS Digital. Perguntei se o mensal também dava para emitir por lá, e dava.

Essa foi a parte mais difícil do projeto, porque eu não usava o portal. O que mais me confundiu foi passar de uma empresa para outra. Eu não sabia que dava para fazer isso sem o certificado de cada cliente: o escritório tem procuração das empresas, então um único login com o certificado dele dá acesso a todas.

Também precisei entender a diferença entre as duas guias. A mensal é o FGTS normal dos funcionários. A do consignado é para pagar as parcelas do empréstimo do Crédito do Trabalhador, que são descontadas do salário, e o DP precisava dela separada. Por último, aprendi como o setor via as pendências de cada empresa.

## Como a automação funciona

Com o processo entendido, escrevi a automação em Python, usando o Playwright para controlar o Chrome. Quem usa é o próprio DP: monta uma planilha com as empresas, que passam de 50, envia para um site interno e inicia a automação por lá.

Para entrar no portal precisa de certificado digital e captcha, e essa parte continua sendo feita por uma pessoa. Enquanto isso, o programa fica de olho no endereço da página. Quando o portal termina de carregar e aparece o botão de trocar de perfil, ele sabe que o login deu certo e começa a trabalhar.

A partir daí, ele busca a lista de empresas por uma API, filtra os clientes ativos e troca de perfil no portal, empresa por empresa. Com o mesmo login, emite a guia mensal, depois a do consignado e, por fim, consulta as pendências.

Com isso, as guias passaram a sair em minutos e, depois do login, ninguém precisa acompanhar a tela. Como não fica ninguém olhando, o próprio programa precisa conferir se existe débito de outro mês antes de emitir.

## Cuidados para não emitir guia errada

Antes de clicar em emitir, a automação olha se só tem débito do mês certo. Ela também vê se o consignado não foi parar na guia mensal, porque o portal coloca ele lá sozinho.

Outro risco é o PDF não baixar mesmo com a guia já gerada, o que poderia levar a uma emissão repetida. Para evitar isso, cada clique é anotado em um registro antes de acontecer. Se o arquivo não chega, o programa procura a guia na consulta do portal, reimprime e usa a biblioteca pypdf para ler o PDF e conferir o mês. Quando não consegue confirmar, avisa para a TI e o DP.

## O que mudou

Quando percebi que dava para levar tudo para o portal numa automação web, foi um alívio muito grande poder tirar isso do Fortes. O que levava uma ou duas horas agora leva uns 10 a 15 minutos, e o robô antigo ficou guardado como plano B. Já são uns dois ou três meses rodando sem problema. E o consignado ninguém tinha me pedido: eu percebi que dava, fui lá e fiz.

## E ainda saiu o aviso de pendências

Com o portal, ainda consegui ver quais clientes estão com pendência no FGTS, outra coisa que não estava no escopo. A consulta só lê os dados, e outra automação envia um aviso por e-mail a cada um deles.

Agora o cliente fica sabendo e pode procurar o escritório para regularizar. Ali eu me senti programador: resolvi um problema e ainda uma coisa que ninguém tinha falado.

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
