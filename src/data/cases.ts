// Cards de "Problemas reais" na home. Cada um abre o texto do blog que conta a história: `texto` é o nome do .md.
export type Case = { nome: string; area: string; problema: string; feito: string; resultado: string; tags: string[]; texto: string };

export const cases: Case[] = [
  {
    nome: "Guias de FGTS",
    area: "Departamento Pessoal",
    problema: "Um robô clicava na tela do Fortes, quebrava a cada mudança e não emitia a guia do consignado.",
    feito: "Uma automação que emite as duas guias pelo portal FGTS Digital e consulta as pendências, com um login só.",
    resultado: "De 1 a 2 horas para 10 a 15 minutos",
    tags: ["Python", "Playwright"],
    texto: "fgts-de-horas-para-minutos",
  },
];
