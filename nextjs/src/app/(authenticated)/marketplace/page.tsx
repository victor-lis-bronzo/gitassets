"use client";

import { Marketplace } from "@/app/(public)/home/components/marketplace";
import useGetAllCardTemplates from "@/hooks/react-query/card-template/get-all";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function MarketplacePage() {
  const session = useSession();

  if (session.status !== "authenticated") {
    return redirect("/home")
  }

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 pt-10 flex flex-col">
      <Marketplace />
    </div>
  );
}
