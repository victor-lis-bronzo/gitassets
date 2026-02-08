import fs from "node:fs/promises"; // Importando a versão baseada em Promessas
import path from "node:path";

type GetHtmlFileProps = {
  filePath: string;
};

export async function getHtmlFile({
  filePath,
}: GetHtmlFileProps): Promise<string> {
  const resolvedFilePath = path.resolve(process.cwd(), filePath);

  try {
    const emailHtml = await fs.readFile(resolvedFilePath, "utf-8");
    return emailHtml;
  } catch (error) {
    console.error(`Erro ao ler o arquivo HTML em: ${resolvedFilePath}`, error);
    throw error;
  }
}
