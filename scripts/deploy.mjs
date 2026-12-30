// Publica o site a partir do computador (npm run deploy). Em Node para rodar igual no Windows, no Mac e no Linux.
import { execSync } from "node:child_process";

if (execSync("git status --porcelain", { encoding: "utf8" }).trim()) {
  console.error("Há mudanças sem commit: faça o commit antes do deploy.");
  process.exit(1);
}
try {
  for (const comando of ["npm run typecheck", "npm run build", "npx wrangler deploy"]) execSync(comando, { stdio: "inherit" });
} catch {
  console.error("O deploy parou no erro acima. Nada novo foi para o ar.");
  process.exit(1);
}
