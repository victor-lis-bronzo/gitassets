import { UserCardType } from "@gitassets/packages";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
interface CardInfoProps {
  name: UserCardType["template"]["name"];
  description: UserCardType["template"]["description"];
}

export function CardInfo({ name, description }: CardInfoProps) {
  return (
    <div className="space-y-1">
      <h3
        className="font-bold text-xl text-primary truncate leading-tight mb-1"
        title={name}
      >
        {name}
      </h3>
      <Tooltip>
        {/* @ts-ignore */}
        <TooltipTrigger asChild>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description ||
              "Sem descrição disponível no momento, logo mais teremos."}
          </p>
        </TooltipTrigger>
        <TooltipContent className="bg-background text-sm text-foreground line-clamp-3 max-w-40 text-wrap">
          {description || "Sem descrição disponível no momento."}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
