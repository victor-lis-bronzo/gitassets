"use client";

import Link from "next/link";
import { toast } from "sonner";
import {
  Copy,
  PencilSimple,
  CalendarBlank,
  ArrowSquareOut,
  BookBookmarkIcon,
  GitBranchIcon,
} from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { UserCardType } from "@gitcards/packages";

type UserCardData = UserCardType;

interface ProfileCardsListProps {
  cards: UserCardData[];
}

export function ProfileCardsList({ cards }: ProfileCardsListProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Link copiado!", {
      description: "A URL do card foi copiada para sua área de transferência.",
    });
  };

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border/50 rounded-xl bg-muted/5 animate-in fade-in-50">
        <div className="bg-muted p-4 rounded-full mb-4">
          <GitBranchIcon className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Nenhum card criado</h3>
        <p className="text-muted-foreground max-w-sm mb-6">
          Escolha um template no marketplace e crie seu primeiro card para
          exibir seus projetos.
        </p>
        <Link href="/marketplace">
          <Button>Ir para o Marketplace</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in-50">
      {cards.map((card) => (
        <Card
          key={card.id}
          className="group relative flex flex-col overflow-hidden border-border/50 bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-0 pb-4 gap-3"
        >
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
                onClick={() =>
                  copyToClipboard(`https://gitcards.io/c/${card.id}`)
                }
                title="Copiar Link"
              >
                <Copy size={20} />
              </Button>

              {/* <Link href={`/c/${card.id}`} target="_blank">
                <Button
                  size="icon"
                  variant="outline"
                  className="h-10 w-10 rounded-full border-primary/20 bg-background text-foreground hover:bg-muted hover:text-primary shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-150"
                  title="Abrir em nova aba"
                >
                  <ArrowSquareOut size={20} />
                </Button>
              </Link> */}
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
              <div
                className="flex items-center gap-1.5"
                title="Data de criação"
              >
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
      ))}
    </div>
  );
}
