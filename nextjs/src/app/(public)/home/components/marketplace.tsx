// @ts-nocheck
// or
// @ts-ignore
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import useGetAllCardTemplates from "@/hooks/react-query/card-template/use-get-all";
import { FeaturedAssets } from "./featured-assets";
import { FeaturedAssetsHeader } from "./featured-assets-header";
import { PriceFilters } from "./price-filters";

export function Marketplace() {
  const [creditCost, setCreditCost] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  const { data: assets, isLoading } = useGetAllCardTemplates({
    query,
    creditCost,
  });

  return (
    <section className="container mx-auto px-6 py-2 flex flex-col lg:flex-row gap-10">
      <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
        <Separator className="bg-gray-800" />
        <PriceFilters
          selectedPrice={creditCost}
          onPriceChange={(value) => {
            setCreditCost(value);
          }}
        />
      </aside>

      <div className="flex-1">
        <FeaturedAssetsHeader onSearchChange={setQuery} />
        <FeaturedAssets assets={assets || []} />
        <div className="mt-12 text-center">
          <Button
            variant="link"
            className="text-gray-400 hover:text-white uppercase tracking-wide"
          >
            View All Assets
          </Button>
        </div>
      </div>
    </section>
  );
}
