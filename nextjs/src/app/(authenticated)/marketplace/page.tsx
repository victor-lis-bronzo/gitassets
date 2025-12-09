import { Marketplace } from "@/app/(public)/home/components/marketplace";

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 pt-10 flex flex-col">
      <Marketplace />
    </div>
  );
}
