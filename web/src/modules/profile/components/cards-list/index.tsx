"use client";

import { UserCardType } from "@gitassets/packages";
import { EmptyState } from "./empty-state";
import { CardItem } from "./card-item";

type UserCardData = UserCardType;

interface ProfileCardsListProps {
  cards: UserCardData[];
}

export function ProfileCardsList({ cards }: ProfileCardsListProps) {
  if (cards.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in-50">
      {cards.map((card) => (
        <CardItem key={card.id} card={card} />
      ))}
    </div>
  );
}