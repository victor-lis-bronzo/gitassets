import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CardTemplateWithUserType } from "@schemas/card-template";
import ExampleCardImage from "./example-card-image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useAcquireCardTemplate from "@/hooks/react-query/card-template/acquire";

type FeaturedAssetsProps = {
  assets: CardTemplateWithUserType[];
};

export function FeaturedAssets({ assets }: FeaturedAssetsProps) {
  const featureCards = assets || [];
  const { mutate: acquireCardTemplate } = useAcquireCardTemplate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {featureCards.map((asset) => (
        <Card
          key={asset.id}
          className="bg-gray-900 border-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10 flex flex-col overflow-hidden group"
        >
          <Dialog>
            <DialogTrigger asChild>
              <div className="cursor-pointer">
                <div
                  className={`w-full h-48 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="w-full h-full bg-gray-900/90 rounded-lg shadow-xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-500">
                    <ExampleCardImage asset={asset} />
                  </div>
                </div>
                <p className="text-xs text-center text-gray-500 py-2">
                  Click to see full
                </p>
              </div>
            </DialogTrigger>
            <DialogContent className="bg-transparent border-none w-full max-w-xl">
              <DialogTitle className="text-white text-lg font-bold mb-4">
                {asset.name}
              </DialogTitle>
              <ExampleCardImage asset={asset} />
            </DialogContent>
          </Dialog>

          <CardContent className="px-5 py-2 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors cursor-pointer truncate pr-2">
                {asset.name}
              </h4>
            </div>
            <p className="text-xs text-gray-500">By {asset.user.name}</p>
          </CardContent>

          <CardFooter className="px-5 py-0 mt-auto flex items-center gap-3 border-t border-gray-800/50 pt-4">
            <span className="text-lg font-bold text-white">
              {asset.creditCost} Credits
            </span>
            <div className="flex-1"></div>
            <Button
              size="sm"
              className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20 cursor-pointer"
              variant="default"
              onClick={() => {
                acquireCardTemplate({
                  cardTemplateId: asset.id,
                });
              }}
            >
              Buy
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
