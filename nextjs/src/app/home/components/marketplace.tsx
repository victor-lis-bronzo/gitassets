
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CategoryFilters } from "./category-filters";
import { PriceFilters } from "./price-filters";
import { FeaturedAssets } from "./featured-assets";
import { FeaturedAssetsHeader } from "./featured-assets-header";
import { CardTemplate } from "@/_types/card-template";

type MarketplaceProps = {
  assets: CardTemplate[];
};

export function Marketplace({ assets }: MarketplaceProps) {
  return (
    <section className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
      <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
        {/* <CategoryFilters /> */}
        <Separator className="bg-gray-800" />
        <PriceFilters />
      </aside>

      <div className="flex-1">
        <FeaturedAssetsHeader />
        <FeaturedAssets assets={assets} />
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