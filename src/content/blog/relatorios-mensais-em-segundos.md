---
title: Como os relatórios mensais do Departamento Pessoal passaram a sair em segundos
description: Como troquei um robô que clicava na tela por uma automação em Python que lê o banco do Fortes, monta os PDFs e envia os relatórios de mais de 50 empresas em segundos.
pubDate: 2026-12-30
atualizado: 2026-12-31
categoria: Automação
tags: [Python, SQL Server, ReportLab]
capa: /img/og-relatorios-dp.png
---

Todo mês, o escritório de contabilidade onde trabalho envia para cada empresa cliente quatro relatórios do Departamento Pessoal: folha de ponto, previsão de férias, aniversariantes e controle de ASO. Quem fazia isso era um RPA, um robô que repete na tela os cliques de uma pessoa. Venho tentando tirar da RPA tudo o que der, e esse era um dos casos.

## Um robô fazendo o caminho de uma pessoa

Ele operava o Fortes, o sistema usado pelo setor, do mesmo jeito que um colaborador faria. Entrava na empresa, abria a folha de ponto e baixava o PDF. Depois repetia o processo para as férias, os aniversariantes e o ASO, e só então enviava tudo ao cliente.

São quatro processos por empresa, multiplicados por mais de 50 empresas, todos presos ao ritmo das telas. O lote levava cerca de uma a duas horas. Os dados que apareciam nelas, porém, já estavam guardados no banco do sistema. Se eu buscasse direto ali, não precisaria abrir o Fortes.

## Encontrar os dados no banco

Para testar essa ideia sem arriscar nada, criei um usuário que só tem permissão de leitura. Com ele, explorei as tabelas até descobrir de onde vinha cada informação dos quatro relatórios.

Isso levou tempo, e achar os dados ainda era só metade do trabalho. O relatório também precisava chegar ao cliente com a cara que ele já conhecia.

## Refazer o PDF

Escrevi a automação em Python, que consulta o SQL Server do Fortes e monta os PDFs com a biblioteca ReportLab. Regras que antes o Fortes aplicava na hora de gerar o relatório, como marcar folgas, férias e feriados na folha de ponto, passaram para o meu código.

A maior dificuldade foi deixar o resultado próximo do original. Depois do envio, o escritório dá baixa na tarefa em um sistema que confere se o PDF segue um modelo cadastrado. Mesmo deixando o meu muito parecido, havia mudanças, e precisei cadastrar o modelo novo para que ele fosse aceito.

## Cuidados antes de enviar

Com o PDF aceito, faltava garantir que ele chegasse só a quem devia. A automação envia apenas para clientes ativos e registra cada empresa concluída, para ninguém receber duas vezes no mesmo mês. Se uma empresa falha, as outras seguem. Também há um modo de teste, que não manda nada ao cliente.

## O que mudou

O robô saiu de cena, e hoje o Fortes nem precisa ser aberto. O lote que levava cerca de uma a duas horas agora sai em segundos, com os e-mails já enviados, e a versão nova está rodando há um bom tempo.

Quando vi que dava para fazer direto no banco, sair de horas para segundos e acabar com todo aquele passo a passo no Fortes, foi um alívio grande, porque era muita coisa que o robô baixava. E o colaborador não precisa mais ficar esperando para seguir com o trabalho do setor.

No mesmo e-mail dos relatórios vai um aviso sobre férias e ASOs vencidos ou perto de vencer, para a empresa se organizar.

## Termos que aparecem no texto

- **Departamento Pessoal (DP):** setor que cuida da folha e das obrigações com os funcionários.
- **ASO:** atestado do exame médico de saúde do trabalhador.
- **RPA:** um robô de software que repete na tela os cliques de uma pessoa.
- **Banco de dados:** o lugar onde o sistema guarda as informações.
- **SQL Server:** o programa de banco de dados usado pelo Fortes.
- **Python:** a linguagem de programação da automação.
- **ReportLab:** biblioteca de Python que cria arquivos PDF.
