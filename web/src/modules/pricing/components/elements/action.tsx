"use client";

import { cn } from "@/lib/utils";
import { forwardRef, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { CreditPackageIdType } from "@gitassets/packages";
import { BuyCreditPackageAction } from "../../actions/buy-credit-package";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

type PricingCardActionProps = React.ComponentProps<typeof Button> & {
  featured?: boolean;
  packageId: CreditPackageIdType;
};

export const PricingCardAction = forwardRef<
  HTMLButtonElement,
  PricingCardActionProps
>(({ className, featured, variant, packageId, ...props }, ref) => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleBuy = () => {
    startTransition(async () => {
      const result = await BuyCreditPackageAction(packageId);

      if (result.success && result.payment_url) {
        window.location.href = result.payment_url;
      } else {
        if (
          result.error === "Você precisa estar logado para comprar créditos."
        ) {
          toast.error("Você precisa estar logado para continuar.");
          router.push("/login");
          return;
        }

        toast.error(result.error || "Ocorreu um erro ao processar sua compra.");
      }
    });
  };

  return (
    <Button
      ref={ref}
      disabled={isPending}
      variant={variant || (featured ? "default" : "outline")}
      className={cn(
        "w-full",
        featured && "bg-emerald-600 hover:bg-emerald-700 text-white",
        className,
      )}
      onClick={handleBuy}
      {...props}
    >
      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {props.children || "Comprar agora"}
    </Button>
  );
});
PricingCardAction.displayName = "PricingCardAction";
