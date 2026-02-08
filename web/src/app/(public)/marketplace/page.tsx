import { Metadata } from "next";
import { Marketplace } from "@/modules/marketplace";
import { CardTemplateService, CardTemplateCategoryService } from "@gitcards/core";
import { CardTemplateType } from "@gitcards/packages";

export const metadata: Metadata = {
  title: "Marketplace | GitCards",
  description: "Encontre os melhores templates para seus cards.",
};

interface MarketplacePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function MarketplacePage({
  searchParams,
}: MarketplacePageProps) {
  const params = await searchParams;
  
  const categoryFilter =
    typeof params.category === "string" ? params.category : undefined;

  const [categories, cardTemplates] = await Promise.all([
    CardTemplateCategoryService.findMany(),
    CardTemplateService.findMany(),
  ]);

  const filteredCards = categoryFilter
    ? cardTemplates.filter((card: CardTemplateType) => card.categoryId === categoryFilter)
    : cardTemplates;

  return (
    <Marketplace.Root>
      <Marketplace.Header>
        <Marketplace.Title>Marketplace</Marketplace.Title>
        <Marketplace.Description>
          Explore nossa coleção de templates exclusivos para personalizar seus
          repositórios.
        </Marketplace.Description>
      </Marketplace.Header>

      <Marketplace.Filter
        categories={categories}
        activeCategory={categoryFilter}
      />

      <Marketplace.Grid>
        {filteredCards.length > 0 ? (
          filteredCards.map((card: CardTemplateType) => (
            <Marketplace.Card
              key={card.id}
              data={card}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            Nenhum card encontrado nesta categoria.
          </div>
        )}
      </Marketplace.Grid>
    </Marketplace.Root>
  );
}
