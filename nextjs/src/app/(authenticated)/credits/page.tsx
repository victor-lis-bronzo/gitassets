import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { CreditPackagesList } from "@/app/(authenticated)/credits/components/credit-packages-list";
import { Coins } from "lucide-react";

export default async function CreditsPage() {
  const session = await getServerSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col pt-20">
      <main className="container mx-auto px-6 py-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Coins className="text-yellow-500 w-8 h-8" /> 
            Buy Credits
          </h2>
          <p className="text-gray-400">
            Purchase credits to acquire premium card templates.
          </p>
        </div>
        
        <CreditPackagesList />
      </main>
    </div>
  );
}
