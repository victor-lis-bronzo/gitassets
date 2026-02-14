"use client";

import Link from "next/link";
import { toast } from "sonner";
import {
  Copy,
  PencilSimple,
  CalendarBlank,
  BookBookmarkIcon,
} from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { UserCardType } from "@gitcards/packages";

interface CardItemProps {
  card: UserCardType;
}

export function CardItem({ card }: CardItemProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Link copiado!", {
      description: "A URL do card foi copiada para sua área de transferência.",
    });
  };

  return (
    <Card className="group relative flex flex-col overflow-hidden border-border/50 bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-0 pb-4 gap-3">
      {/* 1. Preview Area & Hover Actions */}
      <div className="relative aspect-video w-full bg-muted/30 overflow-hidden">
        {/* Placeholder da Imagem (Futuramente a imagem real) */}
        <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-muted/10 flex items-center justify-center">
          <span className="font-mono text-sm text-muted-foreground/30 font-bold uppercase tracking-widest">
            {card.template.name || "Padrão"}
          </span>
        </div>

        {/* Overlay Escuro + Botões (Só aparece no Hover) */}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
          <Link href={`/editor/${card.id}`}>
            <Button
              size="icon"
              className="h-10 w-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-75"
              title="Editar Card"
            >
              <PencilSimple size={20} weight="bold" />
            </Button>
          </Link>

          <Button
            size="icon"
            variant="outline"
            className="h-10 w-10 rounded-full border-primary/20 bg-background text-foreground hover:bg-muted hover:text-primary shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-100"
            onClick={() => copyToClipboard(`https://gitcards.io/c/${card.id}`)}
            title="Copiar Link"
          >
            <Copy size={20} />
          </Button>
        </div>
      </div>

      {/* 2. Conteúdo do Card */}
      <div className="flex flex-col px-5 gap-3">
        {/* Título e Descrição */}
        <div className="space-y-1">
          <h3
            className="font-bold text-xl text-primary truncate leading-tight mb-1"
            title={card.template.name}
          >
            {card.template.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {card.template.description || "Sem descrição disponível."}
          </p>
        </div>

        <Separator className="bg-border/50 mt-1" />

        {/* Metadados (Data e Template) Lado a Lado */}
        <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
          <div className="flex items-center gap-1.5" title="Data de criação">
            <CalendarBlank size={20} className="text-primary/70" />
            <span className="capitalize text-sm">
              {new Intl.DateTimeFormat("pt-BR", {
                dateStyle: "short",
              }).format(new Date(card.createdAt))}
            </span>
          </div>

          {card.template?.category?.name && (
            <div
              className="flex items-center gap-1.5"
              title="Categoria do Template utilizado"
            >
              <BookBookmarkIcon size={20} className="text-primary/70" />
              <span className="capitalize text-sm">
                {card.template?.category?.name}
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
