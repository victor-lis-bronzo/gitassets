"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2 } from "lucide-react";
import { CardTemplateType } from "@gitassets/packages";
import { buyCardTemplate } from "../actions/buy-card-template";
import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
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
  const path = usePathname();

  const handleButtonMessage = () => {
    if (cardTemplate.creditCost > 1000) {
      return isPending ? `...` : `Adquirir `;
    } else {
      return isPending ? `Processando...` : "Adquirir modelo";
    }
  }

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
        toast.error(response.message);
        if (response.path) {
          router.push(`${response.path}?callbackUrl=${encodeURIComponent(path)}`);
        }
      }
    });
  };

  return (
    <Button
      onClick={handleAcquire}
      disabled={isPending}
      className="font-semibold shadow-sm hover:bg-primary/80"
      size="default"
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <ShoppingCart className="size-4 text-background fill-background/10" />
      )}
      <span>{handleButtonMessage()}</span>
    </Button>
  );
}
