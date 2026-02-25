"use client";

import Link from "next/link";
import { toast } from "sonner";
import { CopyIcon, PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { UserCardType } from "@gitassets/packages";
import SvgCard from "@/components/svg-card";
import { ConfirmDialog } from "@/modules/confirm-dialog";
import { deleteCardAction } from "@/app/(authenticated)/profile/_actions/delete-card";

interface CardPreviewProps {
  card: UserCardType;
}

export function CardPreview({ card }: CardPreviewProps) {
  const copyToClipboard = (text: string) => {
    const randomVersion = Math.random().toString(36).substring(2, 8);
    const urlWithVersion = `${text}?v=${randomVersion}`;
    navigator.clipboard.writeText(urlWithVersion);
    toast.success("Link copiado!", {
      description: "A URL do card foi copiada para sua área de transferência.",
    });
  };

  const userCardSvgURL = process.env.NEXT_PUBLIC_BASE_URL
    ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/card/${card.id}`
    : `https://gitassets.victorlisbronzo.me/api/card/${card.id}`;

  return (
    <div className="relative aspect-video w-full bg-muted/30 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-muted/10 flex items-center justify-center p-4">
        <SvgCard svg={card.template.svgContent} fields={card.data} />
      </div>

      {/* Overlay Escuro + Botões (Só aparece no Hover) */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
        <Link href={`/editor/${card.id}`}>
          <Button
            size="icon"
            className="h-10 w-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-75"
            title="Editar Card"
          >
            <PencilSimpleIcon size={20} weight="bold" />
          </Button>
        </Link>

        <Button
          size="icon"
          variant="outline"
          className="h-10 w-10 rounded-full border-primary/20 bg-background text-foreground hover:bg-muted hover:text-primary shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-100"
          onClick={() => copyToClipboard(userCardSvgURL)}
          title="Copiar Link"
        >
          <CopyIcon size={20} />
        </Button>

        <ConfirmDialog.Root>
          <ConfirmDialog.Trigger>
            <Button
              size="icon"
              variant="outline"
              className="h-10 w-10 rounded-full border-destructive/20 bg-background text-destructive hover:bg-destructive hover:text-destructive-foreground shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-150"
              title="Excluir Card"
            >
              <TrashIcon size={20} />
            </Button>
          </ConfirmDialog.Trigger>

          <ConfirmDialog.Content
            title={`Deletar "${card.template.name}"?`}
            description="Essa ação é irreversível e o card será removido permanentemente de sua conta. Os créditos gastos não serão reembolsados."
            confirmLabel="Sim, deletar"
            action={async () => {
              await deleteCardAction({ id: card.id });
            }}
          />
        </ConfirmDialog.Root>
      </div>
    </div>
  );
}
