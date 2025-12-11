"use client";

import useGetUserCards from "@/hooks/react-query/user-card/get-all";
import { useSession } from "next-auth/react";
import { AssetCard } from "./asset-card";
import { AssetCardSkeleton } from "./asset-card-skeleton";

export function AssetGrid() {
  const session = useSession();
  const { data: userCards, isLoading, isError } = useGetUserCards({
    enabled: session.status === "authenticated",
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {isLoading &&
        Array.from({ length: 3 }).map((_, i) => (
          <AssetCardSkeleton key={i} />
        ))}

      {isError && <p className="text-red-500">Error fetching your cards.</p>}

      {userCards?.map((card) => (
        <AssetCard key={card.id} card={card} />
      ))}
    </div>
  );
}
