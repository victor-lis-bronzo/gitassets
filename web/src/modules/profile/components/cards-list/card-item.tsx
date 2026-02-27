"use client";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { UserCardType, UserCardCategoryType } from "@gitassets/packages";
import { CardPreview } from "./card-preview";
import { CardInfo } from "./card-info";
import { CardMetadata } from "./card-metadata";
import { CardCategorySelect } from "./card-category-select";

interface CardItemProps {
  card: UserCardType;
  categories: UserCardCategoryType[];
}

export function CardItem({ card, categories }: CardItemProps) {
  return (
    <Card className="group relative flex flex-col overflow-hidden border-border/50 bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-0 pb-4 gap-3">
      <CardPreview card={card} />

      <div className="flex flex-col px-5 gap-3">
        <CardInfo
          name={card.template.name}
          description={card.template.description}
        />

        <Separator className="bg-border/50 mt-1" />

        <CardCategorySelect card={card} categories={categories} />

        <CardMetadata
          createdAt={card.createdAt}
          categoryName={card.template?.category?.name}
        />
      </div>
    </Card>
  );
}
