import Link from "next/link";
import { Clock, Edit3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ExampleCardImage from "@/app/(public)/home/components/example-card-image";
import { GetUserCardResponseType, GetUserCardsResponseType } from "@schemas/user-card";

interface AssetCardProps {
  card: GetUserCardsResponseType["userCards"][number];
}

export function AssetCard({ card }: AssetCardProps) {
  return (
    <Card
      key={card.id}
      className="bg-gray-900 border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/10 flex flex-col overflow-hidden group"
    >
      <div
        className={`w-full h-40 bg-gradient-to-br from-gray-600/20 to-gray-500/20 relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all`}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 transition-transform duration-500">
          <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-500">
            <ExampleCardImage asset={card as GetUserCardResponseType["userCard"]} />
          </div>
        </div>
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
          <Link href={`/customize/${card.id}`}>
            <Button
              size="sm"
              className="bg-white text-black hover:bg-gray-200 font-semibold"
            >
              <Edit3 className="w-4 h-4 mr-2" /> Open Editor
            </Button>
          </Link>
        </div>
      </div>

      <CardContent className="px-4 flex-1">
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
            {card.template.name}
          </h4>
        </div>
        <p className="text-xs text-gray-500 flex items-center gap-1.5">
          <Clock className="w-3 h-3" /> Edited{" "}
          {new Date(card.updatedAt).toLocaleDateString()}
        </p>
      </CardContent>
    </Card>
  );
}
