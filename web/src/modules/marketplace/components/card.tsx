import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CardTemplateType } from "@gitcards/packages";
import { Coins, ShoppingCart } from "lucide-react";

interface MarketplaceCardProps {
  data: CardTemplateType & { category?: { name: string } };
  className?: string;
}

export function MarketplaceCard({ data, className }: MarketplaceCardProps) {
  let svgContent = data.svgContent
    .replace(/width="[^"]*"/, 'width="90%"')
    .replace(/height="[^"]*"/, 'height="90%"')
    .replace(
      "<svg",
      '<svg preserveAspectRatio="xMidYMid meet" style="margin: auto;"',
    );

  const keys = Object.keys(data.fields);

  keys.map((key) => {
    const value = data.fields[key];
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, "g");
    svgContent = svgContent.replace(regex, value);
  });

  return (
    <Card
      className={cn(
        "group flex flex-col h-full overflow-hidden transition-all hover:shadow-lg border-muted",
        className,
      )}
    >
      {/* Área da Imagem */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {svgContent ? (
          <div
            dangerouslySetInnerHTML={{ __html: svgContent }}
            className="object-cover transition-transform py-4 duration-500 group-hover:scale-105"
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-muted-foreground bg-secondary/30">
            <span className="text-sm">Sem prévia</span>
          </div>
        )}

        {/* Badge de Categoria (Opcional, sobreposta) */}
        {data.category && (
          <div className="absolute top-3 right-3">
            <Badge
              variant="secondary"
              className="backdrop-blur-md bg-background/80 shadow-sm text-xs font-medium"
            >
              {data.category.name}
            </Badge>
          </div>
        )}
      </div>

      {/* Conteúdo */}
      <div className="mb-auto">
        <CardHeader className="px-5">
          <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
            {data.name}
          </h3>
        </CardHeader>

        <CardContent className="px-5 flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-3">
            {data.description || "Sem descrição disponível para este modelo."}
          </p>
        </CardContent>
      </div>

      {/* Ação */}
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

        <Button
          asChild
          className="font-semibold shadow-sm"
          size="default"
        >
          <Link href={`/editor/new?templateId=${data.id}`}>
            <ShoppingCart className="size-4 text-background fill-background/10" />
            <span>Adquirir modelo</span>
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
