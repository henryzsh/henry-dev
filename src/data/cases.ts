/** Ícone de cada ferramenta (Devicon, licença MIT), em public/img/ferramentas. Tag sem ícone aparece só com o nome. */
export const icones: Record<string, string> = { Python: "python", Playwright: "playwright", "SQL Server": "sql-server" };

// Cards de "Problemas reais" na home. Cada um abre o texto do blog que conta a história: `texto` é o nome do .md.
export const cases = [
  {
    nome: "Guias de FGTS",
    area: "Departamento Pessoal",
    problema: "Um robô clicava na tela do Fortes, quebrava a cada mudança e não emitia a guia do consignado.",
    feito: "Uma automação que emite as duas guias pelo portal FGTS Digital e consulta as pendências, com um login só.",
    resultado: "De 1 a 2 horas para 10 a 15 minutos",
    tags: ["Python", "Playwright"],
    texto: "fgts-de-horas-para-minutos",
  },
  {
    nome: "Relatórios mensais do DP",
    area: "Departamento Pessoal",
    problema: "Um robô abria o Fortes e baixava quatro relatórios por empresa, um de cada vez, no ritmo das telas.",
    feito: "Uma automação que lê o banco do Fortes, monta os PDFs e envia por e-mail, sem abrir o sistema.",
    resultado: "De 1 a 2 horas para segundos",
    tags: ["Python", "SQL Server"],
    texto: "relatorios-mensais-em-segundos",
  },
];
