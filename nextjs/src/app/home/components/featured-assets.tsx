import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageIcon } from "lucide-react";
import { CardTemplateWithUser } from "../types";

type FeaturedAssetsProps = {
  assets: CardTemplateWithUser[];
};

export function FeaturedAssets({ assets }: FeaturedAssetsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {assets.map((asset) => (
        <Card
          key={asset.id}
          className="bg-gray-900 border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10 flex flex-col overflow-hidden group"
        >
          <div
            className={`w-full h-48 bg-gradient-to-br ${asset.metadata.gradient} relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all overflow-hidden`}
          >
            <div className="absolute inset-0 bg-black/10"></div>
            {/* Mock UI Element for Preview */}
            <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-500">
              <ImageIcon className="text-gray-600 w-10 h-10 group-hover:text-gray-400 transition-colors" />
            </div>
            <Badge className="absolute top-3 right-3 bg-black/40 backdrop-blur-md hover:bg-black/50 border border-white/10 text-white">
              {asset.metadata.category}
            </Badge>
          </div>

          <CardContent className="p-5 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors cursor-pointer truncate pr-2">
                {asset.name}
              </h4>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              By {asset.user.name}
            </p>
          </CardContent>

          <CardFooter className="p-5 pt-0 mt-auto flex items-center gap-3 border-t border-gray-800/50 pt-4">
            <span className="text-lg font-bold text-white">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(asset.price)}
            </span>
            <div className="flex-1"></div>
            <Button
              size="sm"
              className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20"
            >
              Buy
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
