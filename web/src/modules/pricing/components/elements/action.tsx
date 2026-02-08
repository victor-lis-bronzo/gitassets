"use client";

import { cn } from "@/lib/utils";
import { forwardRef } from "react";
import { Button } from "@/components/ui/button";
import { useBuyCreditPackage } from "@/hooks/react-query/credit-package";
import { CreditPackageIdType } from '@gitcards/packages'

type PricingCardActionProps = React.ComponentProps<typeof Button> & {
  featured?: boolean;
  packageId: CreditPackageIdType;
};

export const PricingCardAction = forwardRef<HTMLButtonElement, PricingCardActionProps>(
  ({ className, featured, variant, packageId, ...props }, ref) => {
    const { mutate: buyCreditPackage } = useBuyCreditPackage();
    return (
      <Button
        ref={ref}
        variant={variant || (featured ? "default" : "outline")}
        className={cn(
          "w-full",
          featured && "bg-emerald-600 hover:bg-emerald-700 text-white",
          className,
        )}
        onClick={() => buyCreditPackage({ 
          id: packageId,
        })}
        {...props}
      />
    );
  },
);
PricingCardAction.displayName = "PricingCardAction";
