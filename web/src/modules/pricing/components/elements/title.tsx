import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export const PricingCardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  return (
    <h3
      ref={ref}
      className={cn("text-xl font-bold text-foreground", className)}
      {...props}
    />
  );
});
PricingCardTitle.displayName = "PricingCardTitle";
