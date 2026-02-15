import path from "path";
import { promises as fs } from "fs";

export async function getHtmlFile({ filename }: { filename: string }) {
  // process.cwd() no Next.js (dev) retorna o caminho da pasta 'web'
  // Precisamos subir um nível (..) e entrar em 'core'
  const devMonorepoPath = path.resolve(
    process.cwd(),
    "../core/src/templates/emails",
    filename,
  );

  // Fallback: Caso o process.cwd() seja a própria pasta 'core' (ex: testes ou scripts isolados)
  const localCorePath = path.resolve(
    process.cwd(),
    "src/templates/emails",
    filename,
  );

  try {
    // Tenta ler do caminho relativo do monorepo (web -> core)
    return await fs.readFile(devMonorepoPath, "utf-8");
  } catch (error) {
    try {
      // Se falhar, tenta ler como se estivesse na raiz do core
      return await fs.readFile(localCorePath, "utf-8");
    } catch (innerError) {
      console.error("❌ Erro Crítico: Template de email não encontrado.");
      console.error(`Tentativa 1 (Monorepo): ${devMonorepoPath}`);
      console.error(`Tentativa 2 (Local): ${localCorePath}`);
      throw error;
    }
  }
}
