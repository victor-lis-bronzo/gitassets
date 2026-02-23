import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Coins } from "lucide-react";
import { CardTemplateWithUserType } from "@gitassets/packages";
import AcquireCardTemplateButton from "./acquire-card-template-button";
import SvgCard from "@/components/svg-card";


interface MarketplaceCardProps {
  data: CardTemplateWithUserType;
  className?: string;
}

export function MarketplaceCard({ data, className }: MarketplaceCardProps) {
  return (
    <Card
      className={cn(
        "group flex flex-col h-full overflow-hidden transition-all hover:shadow-lg border-muted",
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {data?.svgContent ? (
          <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-muted/10 flex items-center justify-center p-4">
            <SvgCard svg={data.svgContent} fields={data.fields} />
          </div>
        ) : (
          <div className="flex items-center justify-center w-full h-full text-muted-foreground bg-secondary/30">
            <span className="text-sm">Sem prévia</span>
          </div>
        )}

        {data.category && (
          <div className="absolute top-2 right-2">
            <Badge
              variant="secondary"
              className="backdrop-blur-md bg-background/80 shadow-sm text-xs font-medium"
            >
              {data.category.name}
            </Badge>
          </div>
        )}
      </div>

      <div className="mb-auto">
        <CardHeader className="px-5">
          <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
            {data.name}
          </h3>
        </CardHeader>

        <CardContent className="px-5 flex-grow">
          <Tooltip>
            {/* @ts-ignore */}
            <TooltipTrigger asChild>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {data.description || "Sem descrição disponível para este modelo."}
              </p>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {data.description || "Sem descrição disponível para este modelo."}
              </p>
            </TooltipContent>
          </Tooltip>
        </CardContent>
      </div>

      <CardFooter className="p-5 py-0 mt-auto flex justify-between items-center gap-3">
        <Badge
          variant="secondary"
          className={cn(
            "gap-1.5 px-3 py-1.5 text-sm font-medium border-primary/20",
            className,
          )}
          title={`O template custa ${data.creditCost} créditos`}
        >
          <Coins className="size-4 text-primary fill-primary/10" />
          <span>{data.creditCost}</span>
        </Badge>

        <AcquireCardTemplateButton cardTemplate={data} />
      </CardFooter>
    </Card>
  );
}
