import { Footer } from "@/modules/layout/footer";
import { Header } from "@/modules/layout/header";
import { Hero } from "./components/hero";
import { Marketplace } from "./components/marketplace";
import { getAllCardTemplatesFn } from "@/hooks/react-query/card-template/get-all";
import { CreditPackagesList } from "@/app/(authenticated)/credits/components/credit-packages-list";

export default async function Home() {
  const cardTemplates = await getAllCardTemplatesFn({});

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      <main className="flex-1 pt-16">
        <Hero />
        <Marketplace />
        <section className="container mx-auto px-6 py-20 border-t border-gray-800">
          <div className="mb-12 text-center">
             <h2 className="text-3xl font-bold text-white mb-4">Get More Credits</h2>
             <p className="text-gray-400">Top up your account to access exclusive templates.</p>
          </div>
          <CreditPackagesList />
        </section>
      </main>
    </div>
  );
}
