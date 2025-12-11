"use client";

import { AssetGrid } from "./components/asset-grid";
import { AssetTabs } from "./components/asset-tabs";
import { PageHeader } from "./components/page-header";

export default function CustomizeDashboard() {
  return (
    <div className="min-h-screen py-14 bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">
      <main className="flex-1 container mx-auto px-6 py-8">
        <PageHeader />
        <AssetTabs />
        <AssetGrid />
      </main>
    </div>
  );
}