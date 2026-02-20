import { Metadata } from "next";
import { Docs } from "@/modules/docs";

export const metadata: Metadata = {
  title: "Como Funciona? | Git Assets",
  description: "Entenda o fluxo simples para adicionar cards incríveis para seus repositórios.",
};

export default function HowItWorksPage() {
  return (
    <main>
      <Docs.Root />
    </main>
  );
}
