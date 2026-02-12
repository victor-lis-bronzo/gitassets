"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PencilSimple,
  Copy,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { UserCardType } from '@gitcards/packages'

type UserCardData = UserCardType;

interface CardItemProps {
  card: UserCardData;
}

export function CardItem({ card }: CardItemProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Link copiado para a área de transferência!");
  };

  return (
    <Card key={card.id} className="group overflow-hidden border-border bg-card hover:border-primary/50 transition-all duration-300">
      <div className="aspect-video bg-muted relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent z-10" />
        <span className="font-mono text-xs text-muted-foreground z-0">Preview</span>

        <div className="absolute bottom-3 right-3 flex gap-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-200">
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8"
            onClick={() => copyToClipboard(`https://gitcards.io/c/${card.id}`)}
            title="Copiar Link"
          >
            <Copy className="w-4 h-4" />
          </Button>
          <Link href={`/editor/${card.id}`}>
            <Button size="icon" className="h-8 w-8" title="Editar">
              <PencilSimple className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            {/* <Badge variant="outline" className="text-[10px] h-5 border-border">
              {card. || "Template"}
            </Badge> */}
          </div>
          <span className="text-[10px] text-muted-foreground">
            {new Intl.DateTimeFormat('pt-BR').format(new Date(card.createdAt))}
          </span>
        </div>
      </div>
    </Card>
  );
}