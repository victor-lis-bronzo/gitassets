"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2 } from "lucide-react";
import { CardTemplateType } from "@gitcards/packages";
import { buyCardTemplate } from "../actions/buy-card-template";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

export default function AcquireCardTemplateButton({
  cardTemplate,
}: {
  cardTemplate: CardTemplateType;
}) {
  const [isPending, startTransition] = useTransition();
  const { update } = useSession();
  const router = useRouter();

  const handleAcquire = () => {
    startTransition(async () => {
      const response = await buyCardTemplate({
        cardTemplateId: cardTemplate.id,
      });

      if (response.success) {
        toast.success(response.message);
        await update();
        router.refresh();
      } else {
        if (response.path) {
          toast.error("Você precisa estar logado para continuar.");
          router.push(response.path);
        } else {
          toast.error(response.message);
        }
      }
    });
  };

  return (
    <Button
      onClick={handleAcquire}
      disabled={isPending}
      className="font-semibold shadow-sm"
      size="default"
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <ShoppingCart className="size-4 text-background fill-background/10" />
      )}
      <span>{isPending ? "Processando..." : "Adquirir modelo"}</span>
    </Button>
  );
}
