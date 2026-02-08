import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export const PricingCardFeatures = forwardRef<
  HTMLUListElement,
  HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => {
  return (
    <ul
      ref={ref}
      className={cn("grid gap-3 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
});
PricingCardFeatures.displayName = "PricingCardFeatures";
