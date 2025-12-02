import { Footer } from "@/modules/layout/footer";
import { Header } from "@/modules/layout/header";
import { Hero } from "./components/hero";
import { Marketplace } from "./components/marketplace";
import { getAllCardTemplatesFn } from "@/hooks/react-query/card-template/get-all";

export default async function Home() {
  const cardTemplates = await getAllCardTemplatesFn({});

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <Hero />
        <Marketplace assets={cardTemplates} />
      </main>
      <Footer />
    </div>
  );
}
