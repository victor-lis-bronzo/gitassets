import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface PricingCardPriceProps extends HTMLAttributes<HTMLDivElement> {
  value: string | number;
  interval?: string;
}

export const PricingCardPrice = forwardRef<HTMLDivElement, PricingCardPriceProps>(
  ({ className, value, interval = "único", ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mt-4 mb-6", className)} {...props}>
        <span className="text-4xl font-bold">{value}</span>
        {interval && (
          <span className="text-muted-foreground ml-2">/ {interval}</span>
        )}
      </div>
    );
  },
);
PricingCardPrice.displayName = "PricingCardPrice";
